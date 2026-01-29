from rest_framework import serializers
from .models import KambiRegistration


class KambiRegistrationSerializer(serializers.ModelSerializer):
    class Meta:
        model = KambiRegistration
        fields = '__all__'
        read_only_fields = ('registration_id', 'user', 'registered_at', 'canceled_at', 'cancel_token')

    def create(self, validated_data):
        # Add logic for race condition prevention
        # Check seats left
        edition = validated_data['event_edition']
        confirmed_count = KambiRegistration.objects.filter(
            event_edition=edition, status='confirmed'
        ).count()
        if confirmed_count >= edition.max_seats:
            raise serializers.ValidationError("No seats left.")
        # Check unique email for confirmed
        email = validated_data['email']
        if KambiRegistration.objects.filter(
            event_edition=edition, email=email, status='confirmed'
        ).exists():
            raise serializers.ValidationError("Email already registered.")
        return super().create(validated_data)


class KambiRegistrationCancelSerializer(serializers.Serializer):
    cancel_token = serializers.UUIDField()