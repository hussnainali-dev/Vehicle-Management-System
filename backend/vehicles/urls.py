from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()

router.register("vehicles", views.VehicleViewSet, basename="vehicle")
router.register("inquiries", views.InquiryViewSet, basename="inquiry")
router.register("categories", views.CategoryViewSet)
router.register("vehicle-models", views.VehicleModelViewSet, basename="vehicle-model")
router.register("roles", views.RoleViewSet, basename="role")

urlpatterns = [
    path("auth/register/", views.register),
    path("auth/login/", views.login),
    path("users/me/", views.current_user),
    path("manufacturers/", views.manufacturers),
    path("cities/", views.cities),
    path("", include(router.urls)),
]