import uuid
from django.db import models
from accounts.models import User


class EventTemplate(models.Model):
    event_template_id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=120)
    default_start_offset = models.SmallIntegerField(help_text="Days after 1-Jan")
    default_duration_days = models.SmallIntegerField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

    class Meta:
        db_table = 'events_eventtemplate'


class EventEdition(models.Model):
    event_edition_id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    event_template = models.ForeignKey(EventTemplate, on_delete=models.CASCADE)
    year = models.SmallIntegerField()
    start_at = models.DateTimeField()
    end_at = models.DateTimeField()
    location = models.CharField(max_length=255)
    max_seats = models.SmallIntegerField()
    registration_opens_at = models.DateTimeField()
    registration_closes_at = models.DateTimeField()
    created_by_user = models.ForeignKey(User, on_delete=models.CASCADE)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.event_template.name} {self.year}"

    class Meta:
        db_table = 'events_eventedition'
        unique_together = ('year', 'event_template')
        constraints = [
            models.CheckConstraint(condition=models.Q(registration_closes_at__gt=models.F('registration_opens_at')), name='registration_closes_after_opens'),
            models.CheckConstraint(condition=models.Q(end_at__gte=models.F('start_at')), name='end_after_start'),
            models.CheckConstraint(condition=models.Q(max_seats__gt=0), name='max_seats_positive'),
        ]
