from django.shortcuts import get_object_or_404
from rest_framework import generics, status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from .models import KambiRegistration
from .serializers import KambiRegistrationSerializer, KambiRegistrationCancelSerializer


class KambiRegistrationCreateAPIView(generics.CreateAPIView):
    serializer_class = KambiRegistrationSerializer
    permission_classes = [AllowAny]

    def perform_create(self, serializer):
        # Optionally assign user if authenticated
        if self.request.user.is_authenticated:
            serializer.save(user=self.request.user)
        else:
            serializer.save()


class KambiRegistrationCancelAPIView(generics.DestroyAPIView):
    permission_classes = [AllowAny]
    serializer_class = KambiRegistrationCancelSerializer

    def delete(self, request, pk):
        registration = get_object_or_404(KambiRegistration, registration_id=pk, status='confirmed')
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        if registration.cancel_token != serializer.validated_data['cancel_token']:
            return Response({'error': 'Invalid cancel token'}, status=status.HTTP_400_BAD_REQUEST)
        registration.status = 'canceled'
        registration.canceled_at = timezone.now()
        registration.save()
        # Send cancellation email via Celery
        # send_cancellation_email.delay(registration.email, ...)
        return Response(status=status.HTTP_204_NO_CONTENT)
