import uuid
from django.db import models
from accounts.models import User
from events.models import EventEdition


class KambiRegistration(models.Model):
    STATUS_CHOICES = [
        ('confirmed', 'Confirmed'),
        ('canceled', 'Canceled'),
    ]
    GENDER_CHOICES = [
        ('Me', 'Me'),
        ('Ke', 'Ke'),
    ]

    registration_id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    event_edition = models.ForeignKey(EventEdition, on_delete=models.CASCADE)
    user = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    jina_la_mwanzo = models.CharField(max_length=60)
    jina_la_kati = models.CharField(max_length=60, null=True, blank=True)
    jina_la_mwisho = models.CharField(max_length=60)
    jinsia = models.CharField(max_length=2, choices=GENDER_CHOICES)
    tarehe_ya_kuzaliwa = models.DateField()
    ni_mwana_efatha = models.BooleanField()
    amesoma_madarasa = models.BooleanField()
    amebatizwa_maji = models.BooleanField()
    amepokea_roho_mtakatifu = models.BooleanField()
    nchi_anayotoka = models.CharField(max_length=60)
    mkoa_wa_kiefatha = models.CharField(max_length=60)
    kituo_eneo = models.CharField(max_length=120)
    zone_anayotoka = models.CharField(max_length=60)
    cell_anayotoka = models.CharField(max_length=60)
    jina_la_mchungaji = models.CharField(max_length=120)
    jina_la_askofu = models.CharField(max_length=120)
    jina_la_cell_leader = models.CharField(max_length=120)
    simu = models.CharField(max_length=20)
    email = models.EmailField(max_length=254)
    mahitaji_malazi = models.BooleanField()
    mahitaji_chakula = models.BooleanField()
    picha_passport = models.CharField(max_length=500)  # Path or URL
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='confirmed')
    registered_at = models.DateTimeField(auto_now_add=True)
    canceled_at = models.DateTimeField(null=True, blank=True)
    cancel_token = models.UUIDField(null=True, blank=True)

    def __str__(self):
        return f"{self.jina_la_mwanzo} {self.jina_la_mwisho} - {self.event_edition}"

    class Meta:
        db_table = 'registrations_kambiregistration'
        unique_together = ('event_edition', 'email')
        constraints = [
            models.UniqueConstraint(fields=['event_edition', 'email'], condition=models.Q(status='confirmed'), name='unique_confirmed_registration'),
        ]
        indexes = [
            models.Index(fields=['event_edition', 'status']),
        ]


class WaitList(models.Model):
    waitlist_id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    event_edition = models.ForeignKey(EventEdition, on_delete=models.CASCADE)
    name = models.CharField(max_length=120)
    email = models.EmailField(max_length=254)
    phone = models.CharField(max_length=20, null=True, blank=True)
    joined_at = models.DateTimeField(auto_now_add=True)
    notified_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return f"{self.name} - {self.event_edition}"

    class Meta:
        db_table = 'registrations_waitlist'


class CheckIn(models.Model):
    checkin_id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    registration = models.ForeignKey(KambiRegistration, on_delete=models.CASCADE)
    checked_in_at = models.DateTimeField(auto_now_add=True)
    checked_in_by_user = models.ForeignKey(User, on_delete=models.CASCADE)

    def __str__(self):
        return f"Check-in for {self.registration}"

    class Meta:
        db_table = 'registrations_checkin'
