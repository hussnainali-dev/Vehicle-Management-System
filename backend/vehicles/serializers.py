from django.contrib.auth.models import User
from django.contrib.auth.hashers import make_password
from rest_framework import serializers

from .models import (
    Vehicle, VehicleModel, Inquiry, Category, Role, UserProfile
)


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = "__all__"

class VehicleModelSerializer(serializers.ModelSerializer):
    categoryId = serializers.PrimaryKeyRelatedField(source="category", queryset=Category.objects.all())
    categoryName = serializers.CharField(source="category.name", read_only=True)
    createdDate = serializers.DateTimeField(source="created_at", read_only=True)
    launchYear = serializers.IntegerField(source="launch_year")
    launchPrice = serializers.DecimalField(source="launch_price", max_digits=12, decimal_places=0)
    engineCapacity = serializers.CharField(source="engine_capacity", allow_blank=True, required=False)
    engineType = serializers.CharField(source="engine_type", allow_blank=True, required=False)
    bodyType = serializers.CharField(source="body_type", allow_blank=True, required=False)
    driveType = serializers.CharField(source="drive_type", allow_blank=True, required=False)
    seatingCapacity = serializers.IntegerField(source="seating_capacity", required=False)
    fuelType = serializers.CharField(source="fuel_type", allow_blank=True, required=False)
    colorOptions = serializers.CharField(source="color_options", allow_blank=True, required=False)

    class Meta:
        model = VehicleModel
        fields = [
            "id", "name", "description", "image", "createdDate", "categoryId", "categoryName",
            "launchYear", "launchPrice", "engineCapacity", "engineType", "transmission", "bodyType",
            "driveType", "seatingCapacity", "fuelType", "variant", "colorOptions",
        ]


class VehicleSerializer(serializers.ModelSerializer):
    seller_name = serializers.CharField(
        source="seller.username",
        read_only=True
    )
    category_name = serializers.CharField(
        source="category.name",
        read_only=True,
        allow_null=True
    )

    class Meta:
        model = Vehicle
        fields = "__all__"
        read_only_fields = ["seller", "status"]


class InquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = Inquiry
        fields = "__all__"
        read_only_fields = ["buyer"]


class RoleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Role
        fields = ["id", "name", "rank"]


class RegisterSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=100)
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)
    roleId = serializers.IntegerField()
    contactNumber = serializers.CharField(max_length=20)
    dateOfBirth = serializers.DateField()
    securityQuestion = serializers.CharField(max_length=100)
    securityAnswer = serializers.CharField(max_length=100)
    image = serializers.CharField(required=False, allow_blank=True)

    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError(
                "This email is already registered."
            )
        return value

    def validate_roleId(self, value):
        role = Role.objects.filter(id=value).first()
        if role is None:
            raise serializers.ValidationError("Invalid role selected.")
        if role.name.lower() == "admin":
            raise serializers.ValidationError("Administrator accounts cannot be self-registered.")
        return value

    def create(self, data):
        role = Role.objects.get(id=data["roleId"])

        base_username = data["email"].split("@")[0]
        username = base_username
        counter = 1

        while User.objects.filter(username=username).exists():
            username = f"{base_username}{counter}"
            counter += 1

        user = User.objects.create_user(
            username=username,
            email=data["email"],
            password=data["password"]
        )

        UserProfile.objects.create(
            user=user,
            role=role,
            name=data["name"],
            contact_number=data["contactNumber"],
            date_of_birth=data["dateOfBirth"],
            security_question=data["securityQuestion"],
            security_answer=make_password(data["securityAnswer"]),
            image=data.get("image", "")
        )

        return user