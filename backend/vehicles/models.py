from django.conf import settings
from django.contrib.auth.models import User
from django.db import models

class Category(models.Model):
    name = models.CharField(max_length=60, unique=True)
    def __str__(self): return self.name

class VehicleModel(models.Model):
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name="models")
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    image = models.TextField(blank=True)
    launch_year = models.PositiveIntegerField()
    launch_price = models.DecimalField(max_digits=12, decimal_places=0, default=0)
    engine_capacity = models.CharField(max_length=20, blank=True)
    engine_type = models.CharField(max_length=30, blank=True)
    transmission = models.CharField(max_length=60, blank=True)
    body_type = models.CharField(max_length=30, blank=True)
    drive_type = models.CharField(max_length=30, blank=True)
    seating_capacity = models.PositiveSmallIntegerField(default=0)
    fuel_type = models.CharField(max_length=30, blank=True)
    variant = models.CharField(max_length=60, blank=True)
    color_options = models.CharField(max_length=150, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["name"]

    def __str__(self):
        return self.name

class Vehicle(models.Model):
    STATUS = [("pending", "Pending"), ("approved", "Approved"), ("rejected", "Rejected"), ("sold", "Sold")]
    CONDITION = [("new", "New"), ("used", "Used")]
    LISTING_TYPE = [("sale", "For sale"), ("wanted", "Wanted"), ("exchange", "Exchange")]
    seller = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="vehicles")
    category = models.ForeignKey(Category, null=True, blank=True, on_delete=models.SET_NULL)
    title = models.CharField(max_length=150)
    manufacturer = models.CharField(max_length=60)
    model = models.CharField(max_length=60)
    year = models.PositiveIntegerField()
    price = models.DecimalField(max_digits=12, decimal_places=0)
    city = models.CharField(max_length=60)
    condition = models.CharField(max_length=10, choices=CONDITION, default="used")
    mileage_km = models.PositiveIntegerField(default=0)
    description = models.TextField(blank=True)
    image = models.ImageField(upload_to="vehicles/", null=True, blank=True)
    registration_city = models.CharField(max_length=60, blank=True)
    number_plate = models.CharField(max_length=20, blank=True)
    exterior_color = models.CharField(max_length=40, blank=True)
    is_registered = models.BooleanField(default=False)
    is_negotiable = models.BooleanField(default=False)
    contact_number = models.CharField(max_length=20, blank=True)
    listing_type = models.CharField(max_length=10, choices=LISTING_TYPE, default="sale")
    starts_on = models.DateField(null=True, blank=True)
    ends_on = models.DateField(null=True, blank=True)
    status = models.CharField(max_length=10, choices=STATUS, default="pending")
    created_at = models.DateTimeField(auto_now_add=True)
    class Meta: ordering = ["-created_at"]
    def __str__(self): return self.title

class Inquiry(models.Model):
    vehicle = models.ForeignKey(Vehicle, on_delete=models.CASCADE, related_name="inquiries")
    buyer = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    message = models.TextField()
    offer_price = models.DecimalField(max_digits=12, decimal_places=0, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

class Role(models.Model):
    name = models.CharField(max_length=30, unique=True)
    rank = models.PositiveIntegerField(default=1)

    def __str__(self):
        return self.name


class UserProfile(models.Model):
    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name="profile"
    )

    role = models.ForeignKey(
        Role,
        on_delete=models.PROTECT,
        related_name="users"
    )

    name = models.CharField(max_length=100)
    contact_number = models.CharField(max_length=20)
    date_of_birth = models.DateField()
    security_question = models.CharField(max_length=100)
    security_answer = models.CharField(max_length=255)
    image = models.TextField(blank=True)

    def __str__(self):
        return self.name
