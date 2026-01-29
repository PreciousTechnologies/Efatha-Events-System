import uuid
from django.db import models
from accounts.models import User
from events.models import EventEdition


class SystemSetting(models.Model):
    id = models.SmallIntegerField(primary_key=True, default=1)
    active_event_edition = models.OneToOneField(EventEdition, on_delete=models.CASCADE, unique=True)
    updated_at = models.DateTimeField(auto_now=True)
    updated_by_user = models.ForeignKey(User, on_delete=models.CASCADE)

    def __str__(self):
        return f"Active Edition: {self.active_event_edition}"

    class Meta:
        db_table = 'core_systemsetting'
        constraints = [
            models.CheckConstraint(condition=models.Q(id=1), name='single_row_only'),
        ]
