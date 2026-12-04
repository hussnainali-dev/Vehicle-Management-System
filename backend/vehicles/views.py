
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.db.models import Q

from drf_spectacular.utils import (
    extend_schema,
    inline_serializer,
    OpenApiParameter
)

from rest_framework import (
    viewsets,
    permissions,
    filters,
    serializers
)

from rest_framework.authtoken.models import Token
from rest_framework.decorators import api_view, permission_classes
from rest_framework.decorators import action
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser
from rest_framework.response import Response

from .models import Vehicle, VehicleModel, Inquiry, Category, Role
from .serializers import *


# ==========================================
# CUSTOM PERMISSIONS
# ==========================================

class IsOwnerOrReadOnly(permissions.BasePermission):

    def has_object_permission(self, request, view, obj):
        return (
            request.method in permissions.SAFE_METHODS
            or obj.seller == request.user
            or request.user.is_staff
        )


# ==========================================
# VEHICLE API
# ==========================================

@extend_schema(
    parameters=[
        OpenApiParameter("q", str, description="Search in title or model"),
        OpenApiParameter("manufacturer", str),
        OpenApiParameter("city", str),
        OpenApiParameter("min_price", int),
        OpenApiParameter("max_price", int),
    ]
)
class VehicleViewSet(viewsets.ModelViewSet):

    serializer_class = VehicleSerializer

    permission_classes = [
        permissions.IsAuthenticatedOrReadOnly,
        IsOwnerOrReadOnly
    ]

    parser_classes = [
        MultiPartParser,
        FormParser,
        JSONParser
    ]

    filter_backends = [filters.OrderingFilter]

    def get_queryset(self):

        if getattr(self, "swagger_fake_view", False):
            return Vehicle.objects.none()

        qs = Vehicle.objects.all()

        u = self.request.user
        p = self.request.query_params

        if not u.is_staff:
            qs = qs.filter(
                Q(status="approved") | Q(seller=u.id)
            )

        if p.get("q"):
            qs = qs.filter(
                Q(title__icontains=p["q"]) |
                Q(model__icontains=p["q"])
            )

        if p.get("manufacturer"):
            qs = qs.filter(
                manufacturer__iexact=p["manufacturer"]
            )

        if p.get("category"):
            qs = qs.filter(category_id=p["category"])

        if p.get("city"):
            qs = qs.filter(
                city__iexact=p["city"]
            )

        if p.get("min_price"):
            qs = qs.filter(
                price__gte=p["min_price"]
            )

        if p.get("max_price"):
            qs = qs.filter(
                price__lte=p["max_price"]
            )

        return qs

    def perform_create(self, serializer):
        serializer.save(seller=self.request.user)

    @action(detail=True, methods=["post"], permission_classes=[permissions.IsAdminUser])
    def moderate(self, request, pk=None):
        vehicle = self.get_object()
        new_status = request.data.get("status")
        if new_status not in {"approved", "rejected", "sold"}:
            return Response(
                {"status": "Choose approved, rejected, or sold."},
                status=400,
            )
        vehicle.status = new_status
        vehicle.save(update_fields=["status"])
        return Response(self.get_serializer(vehicle).data)

    @action(detail=False, methods=["get"], permission_classes=[permissions.IsAuthenticated])
    def mine(self, request):
        vehicles = Vehicle.objects.filter(seller=request.user)
        serializer = self.get_serializer(vehicles, many=True)
        return Response(serializer.data)


# ==========================================
# INQUIRY API
# ==========================================

class InquiryViewSet(viewsets.ModelViewSet):

    serializer_class = InquirySerializer

    permission_classes = [
        permissions.IsAuthenticated
    ]

    def get_queryset(self):

        if getattr(self, "swagger_fake_view", False):
            return Inquiry.objects.none()

        user = self.request.user

        if user.is_staff:
            return Inquiry.objects.all()

        return Inquiry.objects.filter(
            Q(buyer=user) |
            Q(vehicle__seller=user)
        )

    def perform_create(self, serializer):
        serializer.save(buyer=self.request.user)


# ==========================================
# CATEGORY API
# ==========================================

class CategoryViewSet(viewsets.ModelViewSet):

    queryset = Category.objects.all()

    serializer_class = CategorySerializer

    def get_permissions(self):
        permission = permissions.AllowAny if self.request.method in permissions.SAFE_METHODS else permissions.IsAdminUser
        return [permission()]

class VehicleModelViewSet(viewsets.ModelViewSet):
    serializer_class = VehicleModelSerializer
    queryset = VehicleModel.objects.select_related("category").all()

    def get_queryset(self):
        queryset = super().get_queryset()
        category_id = self.request.query_params.get("category")
        return queryset.filter(category_id=category_id) if category_id else queryset

    def get_permissions(self):
        permission = permissions.AllowAny if self.request.method in permissions.SAFE_METHODS else permissions.IsAdminUser
        return [permission()]


# ==========================================
# ROLE API
# ==========================================

class RoleViewSet(viewsets.ReadOnlyModelViewSet):

    queryset = Role.objects.all().order_by("rank")

    serializer_class = RoleSerializer

    permission_classes = [
        permissions.AllowAny
    ]


# ==========================================
# USER REGISTRATION API
# ==========================================

@extend_schema(
    request=RegisterSerializer,
    responses=inline_serializer(
        "RegisterResponse",
        {
            "token": serializers.CharField(),
            "username": serializers.CharField()
        }
    ),
    tags=["auth"]
)
@api_view(["POST"])
@permission_classes([permissions.AllowAny])
def register(request):

    serializer = RegisterSerializer(data=request.data)

    serializer.is_valid(raise_exception=True)

    user = serializer.save()

    token, created = Token.objects.get_or_create(
        user=user
    )

    return Response(
        {
            "token": token.key,
            "username": user.username
        },
        status=201
    )


# ==========================================
# USER LOGIN API
# ==========================================

@extend_schema(
    request=inline_serializer(
        "LoginRequest",
        {
            "email": serializers.EmailField(),
            "password": serializers.CharField()
        }
    ),
    responses=inline_serializer(
        "LoginResponse",
        {
            "token": serializers.CharField(),
            "username": serializers.CharField(),
            "is_admin": serializers.BooleanField()
        }
    ),
    tags=["auth"]
)
@api_view(["POST"])
@permission_classes([permissions.AllowAny])
def login(request):
    identifier = request.data.get("email") or request.data.get("username")
    username = identifier
    if identifier and "@" in identifier:
        matching_user = User.objects.filter(email__iexact=identifier).only("username").first()
        if matching_user:
            username = matching_user.username

    user = authenticate(
        username=username,
        password=request.data.get("password")
    )

    if not user:
        return Response(
            {"detail": "Invalid username or password."},
            status=400
        )

    token, created = Token.objects.get_or_create(
        user=user
    )
    profile = getattr(user, "profile", None)

    return Response(
        {
            "token": token.key,
            "username": user.username,
            "is_admin": user.is_staff,
            "id": user.id,
            "email": user.email,
            "name": profile.name if profile else user.get_full_name() or user.username,
            "contactNumber": profile.contact_number if profile else "",
            "dateOfBirth": profile.date_of_birth if profile else None,
            "image": profile.image if profile else "",
            "roleId": profile.role_id if profile else None,
            "roleName": profile.role.name if profile else ("Admin" if user.is_staff else "User"),
        }
    )


@api_view(["GET", "DELETE"])
@permission_classes([permissions.IsAuthenticated])
def current_user(request):
    user = request.user
    profile = getattr(user, "profile", None)
    if request.method == "DELETE":
        user.delete()
        return Response(status=204)

    return Response({
        "id": user.id,
        "username": user.username,
        "email": user.email,
        "is_admin": user.is_staff,
        "name": profile.name if profile else user.get_full_name() or user.username,
        "contactNumber": profile.contact_number if profile else "",
        "dateOfBirth": profile.date_of_birth if profile else None,
        "image": profile.image if profile else "",
        "roleId": profile.role_id if profile else None,
        "roleName": profile.role.name if profile else ("Admin" if user.is_staff else "User"),
    })


# ==========================================
# MANUFACTURER API
# ==========================================

@extend_schema(
    responses=serializers.ListField(
        child=serializers.CharField()
    )
)
@api_view(["GET"])
@permission_classes([permissions.AllowAny])
def manufacturers(request):

    data = Vehicle.objects.filter(
        status="approved"
    ).values_list(
        "manufacturer",
        flat=True
    ).distinct()

    return Response(sorted(data))


# ==========================================
# CITY API
# ==========================================

@extend_schema(
    responses=serializers.ListField(
        child=serializers.CharField()
    )
)
@api_view(["GET"])
@permission_classes([permissions.AllowAny])
def cities(request):

    data = Vehicle.objects.filter(
        status="approved"
    ).values_list(
        "city",
        flat=True
    ).distinct()

    return Response(sorted(data))
