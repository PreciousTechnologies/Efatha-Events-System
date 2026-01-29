from django.urls import path
from .views import CurrentEventAPIView, EventEditionViewSet, EventTemplateViewSet, SeatsLeftAPIView, AdminExportCSVView

urlpatterns = [
    path('current', CurrentEventAPIView.as_view(), name='current-event'),
    path('<uuid:pk>/seats-left', SeatsLeftAPIView.as_view(), name='seats-left'),
    path('admin/export/<uuid:pk>/csv', AdminExportCSVView.as_view(), name='admin-export-csv'),
]

# For ViewSet
from rest_framework.routers import DefaultRouter
router = DefaultRouter()
router.register(r'', EventEditionViewSet)
router.register(r'eventtemplates', EventTemplateViewSet)
urlpatterns += router.urls