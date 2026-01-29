from django.contrib import admin
from .models import EventTemplate, EventEdition


@admin.register(EventTemplate)
class EventTemplateAdmin(admin.ModelAdmin):
    list_display = ('name', 'default_start_offset', 'default_duration_days', 'created_at')
    search_fields = ('name',)


@admin.register(EventEdition)
class EventEditionAdmin(admin.ModelAdmin):
    list_display = ('event_template', 'year', 'start_at', 'end_at', 'location', 'max_seats', 'is_active')
    list_filter = ('is_active', 'year')
    search_fields = ('event_template__name', 'location')
    readonly_fields = ('created_at', 'updated_at')
