import uuid
from django.db import models


class MediaFile(models.Model):
    FILE_TYPES = [
        ('image', 'Image'),
        ('pdf', 'PDF'),
    ]

    file_id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    object_type = models.CharField(max_length=30)  # e.g., 'KambiRegistration'
    object_id = models.UUIDField()
    file_type = models.CharField(max_length=10, choices=FILE_TYPES)
    original_name = models.CharField(max_length=255)
    stored_path = models.CharField(max_length=500)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.object_type} {self.object_id} - {self.original_name}"

    class Meta:
        db_table = 'media_mediafile'
