from django.contrib import admin
from .models import Vehicle, Category, Inquiry
@admin.register(Vehicle)
class VehicleAdmin(admin.ModelAdmin):
    list_display = ("title", "manufacturer", "price", "city", "status", "seller")
    list_filter = ("status", "condition", "city"); search_fields = ("title", "model")
    actions = ["approve", "reject"]
    @admin.action(description="Approve selected listings")
    def approve(self, request, qs): qs.update(status="approved")
    @admin.action(description="Reject selected listings")
    def reject(self, request, qs): qs.update(status="rejected")
admin.site.register(Category); admin.site.register(Inquiry)
