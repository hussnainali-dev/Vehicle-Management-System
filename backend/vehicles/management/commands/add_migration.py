from django.core.management import BaseCommand, call_command
class Command(BaseCommand):
    help = "EF-style: Add-Migration <Name>  (creates a migration from model changes)"
    def add_arguments(self, p): p.add_argument("name", nargs="?", default="Auto")
    def handle(self, *a, **o):
        call_command("makemigrations", "vehicles", name=o["name"].lower())
