from django.urls import path
from .views import KambiRegistrationCreateAPIView, KambiRegistrationCancelAPIView

urlpatterns = [
    path('', KambiRegistrationCreateAPIView.as_view(), name='registration-create'),
    path('<uuid:pk>', KambiRegistrationCancelAPIView.as_view(), name='registration-cancel'),
]