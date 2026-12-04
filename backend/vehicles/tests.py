from django.contrib.auth.models import User
from rest_framework import status
from rest_framework.test import APITestCase

from .models import Category, Role, Vehicle, VehicleModel


class VehicleApiTests(APITestCase):
    def setUp(self):
        self.seller = User.objects.create_user(
            username="seller",
            email="seller@example.com",
            password="Seller@123",
        )
        self.other_seller = User.objects.create_user(
            username="other",
            email="other@example.com",
            password="Seller@123",
        )
        self.category = Category.objects.create(name="Sedan")
        self.vehicle = Vehicle.objects.create(
            seller=self.seller,
            category=self.category,
            title="Toyota Corolla",
            manufacturer="Toyota",
            model="Corolla",
            year=2022,
            price=5000000,
            city="Lahore",
            status="approved",
        )
        Vehicle.objects.create(
            seller=self.other_seller,
            category=self.category,
            title="Honda Civic",
            manufacturer="Honda",
            model="Civic",
            year=2021,
            price=6000000,
            city="Karachi",
            status="pending",
        )

    def test_public_vehicle_search_applies_category_and_city_filters(self):
        response = self.client.get(
            "/api/vehicles/",
            {"q": "corolla", "category": self.category.id, "city": "Lahore"},
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual([item["id"] for item in response.data], [self.vehicle.id])

    def test_mine_returns_only_authenticated_sellers_listings(self):
        self.client.force_authenticate(self.seller)

        response = self.client.get("/api/vehicles/mine/")

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]["seller"], self.seller.id)

    def test_create_assigns_seller_and_keeps_listing_pending(self):
        self.client.force_authenticate(self.seller)

        response = self.client.post(
            "/api/vehicles/",
            {
                "category": self.category.id,
                "title": "Mazda 3",
                "manufacturer": "Mazda",
                "model": "3",
                "year": 2023,
                "price": 4500000,
                "city": "Islamabad",
                "condition": "used",
                "mileage_km": 12000,
                "listing_type": "sale",
            },
            format="multipart",
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data["seller"], self.seller.id)
        self.assertEqual(response.data["status"], "pending")

    def test_admin_can_moderate_vehicle_listing(self):
        admin = User.objects.create_superuser(
            username="admin",
            email="admin@example.com",
            password="Admin@123",
        )
        self.client.force_authenticate(admin)

        response = self.client.post(
            f"/api/vehicles/{self.vehicle.id}/moderate/",
            {"status": "rejected"},
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.vehicle.refresh_from_db()
        self.assertEqual(self.vehicle.status, "rejected")

    def test_admin_can_create_vehicle_model_catalog_entry(self):
        admin = User.objects.create_superuser(
            username="admin",
            email="admin@example.com",
            password="Admin@123",
        )
        self.client.force_authenticate(admin)

        response = self.client.post(
            "/api/vehicle-models/",
            {
                "name": "Corolla Altis",
                "description": "Family sedan",
                "categoryId": self.category.id,
                "launchYear": 2024,
                "launchPrice": 5000000,
            },
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data["categoryName"], self.category.name)
        self.assertEqual(VehicleModel.objects.count(), 1)


class AuthenticationApiTests(APITestCase):
    def test_login_accepts_registered_email(self):
        User.objects.create_user(
            username="account",
            email="account@example.com",
            password="SecurePass123!",
        )

        response = self.client.post(
            "/api/auth/login/",
            {"email": "account@example.com", "password": "SecurePass123!"},
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("token", response.data)
        self.assertFalse(response.data["is_admin"])

    def test_registration_rejects_admin_role(self):
        admin_role = Role.objects.get(name="Admin")

        response = self.client.post(
            "/api/auth/register/",
            {
                "name": "New User",
                "email": "new@example.com",
                "password": "SecurePass123!",
                "roleId": admin_role.id,
                "contactNumber": "03001234567",
                "dateOfBirth": "1990-01-01",
                "securityQuestion": "First car?",
                "securityAnswer": "Blue",
            },
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("roleId", response.data)
