from django.contrib import admin
from .models import KambiRegistration, WaitList, CheckIn


@admin.register(KambiRegistration)
class KambiRegistrationAdmin(admin.ModelAdmin):
    list_display = ('jina_la_mwanzo', 'jina_la_mwisho', 'email', 'event_edition', 'status', 'registered_at')
    list_filter = ('status', 'event_edition', 'ni_mwana_efatha')
    search_fields = ('jina_la_mwanzo', 'jina_la_mwisho', 'email')
    readonly_fields = ('registration_id', 'registered_at', 'canceled_at')


@admin.register(WaitList)
class WaitListAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'event_edition', 'joined_at')
    search_fields = ('name', 'email')


@admin.register(CheckIn)
class CheckInAdmin(admin.ModelAdmin):
    list_display = ('registration', 'checked_in_at', 'checked_in_by_user')
    search_fields = ('registration__jina_la_mwanzo', 'registration__email')
