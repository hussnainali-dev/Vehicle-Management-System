from django.core.management import BaseCommand, call_command
class Command(BaseCommand):
    help = "EF-style: Update-Database  (applies pending migrations; --seed adds sample data)"
    def add_arguments(self, p): p.add_argument("--seed", action="store_true")
    def handle(self, *a, **o):
        call_command("makemigrations", "vehicles", interactive=False)
        call_command("migrate")
        if o["seed"]: call_command("seed_data")
        self.stdout.write(self.style.SUCCESS("Done. Database is up to date."))
