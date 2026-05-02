from django.contrib import admin
from .models import Payment


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = (
        "user",
        "course",
        "amount",
        "status",
        "razorpay_order_id",
        "created_at"
    )

    search_fields = (
        "user__username",
        "course__title",
        "razorpay_order_id"
    )

    list_filter = ("status", "created_at")