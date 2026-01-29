from django.urls import path
from .views import SystemSettingViewSet

from rest_framework.routers import DefaultRouter
router = DefaultRouter()
router.register(r'settings', SystemSettingViewSet)
urlpatterns = router.urls