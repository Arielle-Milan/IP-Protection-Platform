from django.contrib import admin
from .models import DigitalWork


@admin.register(DigitalWork)
class DigitalWorkAdmin(admin.ModelAdmin):
    list_display = ('title', 'owner', 'work_type', 'created_at')
    search_fields = ('title', 'description', 'file_hash')
    readonly_fields = ('id', 'file_hash', 'blockchain_ref', 'created_at')