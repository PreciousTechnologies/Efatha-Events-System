from rest_framework import serializers
from .models import EventEdition, EventTemplate


class EventTemplateSerializer(serializers.ModelSerializer):
    class Meta:
        model = EventTemplate
        fields = '__all__'


class EventEditionSerializer(serializers.ModelSerializer):
    event_template_name = serializers.CharField(source='event_template.name', read_only=True)
    is_currently_active = serializers.SerializerMethodField()

    class Meta:
        model = EventEdition
        fields = '__all__'

    def get_is_currently_active(self, obj):
        try:
            from core.models import SystemSetting
            setting = SystemSetting.objects.get(id=1)
            return setting.active_event_edition == obj
        except:
            return False