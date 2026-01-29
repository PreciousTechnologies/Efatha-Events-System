from django.contrib import admin
from .models import MediaFile


@admin.register(MediaFile)
class MediaFileAdmin(admin.ModelAdmin):
    list_display = ('object_type', 'object_id', 'file_type', 'original_name', 'uploaded_at')
    list_filter = ('file_type', 'object_type')
    search_fields = ('original_name',)
