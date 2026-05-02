from django.contrib import admin
from .models import Document, ChatHistory, Lead


@admin.register(Document)
class DocumentAdmin(admin.ModelAdmin):
    list_display = ("user", "file", "uploaded_at")


@admin.register(ChatHistory)
class ChatHistoryAdmin(admin.ModelAdmin):
    list_display = ("user", "question", "created_at")


@admin.register(Lead)
class LeadAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "phone", "created_at")
    search_fields = ("name", "email", "phone")