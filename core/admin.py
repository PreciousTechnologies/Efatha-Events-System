from django.contrib import admin
from .models import SystemSetting


@admin.register(SystemSetting)
class SystemSettingAdmin(admin.ModelAdmin):
    list_display = ('active_event_edition', 'updated_at', 'updated_by_user')
    readonly_fields = ('updated_at',)
