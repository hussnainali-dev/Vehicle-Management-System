from django.contrib.auth.models import User
from django.core.management import BaseCommand
from vehicles.models import Vehicle, Category, Role
SAMPLE = [("Toyota Corolla Altis 1.6", "Toyota", "Corolla", 2021, 6500000, "Lahore"),
    ("Honda Civic Oriel 1.8", "Honda", "Civic", 2020, 7200000, "Karachi"),
    ("Suzuki Alto VXL", "Suzuki", "Alto", 2022, 2900000, "Islamabad"),
    ("Kia Sportage Alpha", "Kia", "Sportage", 2022, 8800000, "Lahore"),
    ("Hyundai Tucson AWD", "Hyundai", "Tucson", 2021, 9100000, "Faisalabad"),
    ("Toyota Yaris ATIV X", "Toyota", "Yaris", 2023, 5400000, "Multan")]
class Command(BaseCommand):
    def handle(self, *a, **o):
        Role.objects.get_or_create(name="Admin", defaults={"rank": 1})
        Role.objects.get_or_create(name="User", defaults={"rank": 2})
        if not User.objects.filter(username="admin").exists():
            User.objects.create_superuser("admin", "admin@pakclassified.pk", "Admin@123")
        seller, _ = User.objects.get_or_create(username="seller1"); seller.set_password("Seller@123"); seller.save()
        cat, _ = Category.objects.get_or_create(name="Sedan")
        for t, m, mo, y, p, c in SAMPLE:
            Vehicle.objects.get_or_create(title=t, defaults=dict(seller=seller, category=cat, manufacturer=m,
                model=mo, year=y, price=p, city=c, status="approved", description="Well maintained, first owner."))
        self.stdout.write("Seeded. Admin: admin / Admin@123")
