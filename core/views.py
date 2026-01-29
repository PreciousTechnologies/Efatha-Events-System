from rest_framework import viewsets, status
from rest_framework.permissions import IsAdminUser
from rest_framework.response import Response
from rest_framework.decorators import action
from .models import SystemSetting
from .serializers import SystemSettingSerializer


class SystemSettingViewSet(viewsets.ModelViewSet):
    queryset = SystemSetting.objects.all()
    serializer_class = SystemSettingSerializer
    permission_classes = [IsAdminUser]

    @action(detail=False, methods=['patch'], url_path='active')
    def set_active_edition(self, request):
        edition_id = request.data.get('active_event_edition_id')
        if not edition_id:
            return Response({'error': 'active_event_edition_id required'}, status=status.HTTP_400_BAD_REQUEST)
        try:
            setting, created = SystemSetting.objects.get_or_create(
                id=1, defaults={'active_event_edition_id': edition_id, 'updated_by_user': request.user}
            )
            if not created:
                setting.active_event_edition_id = edition_id
                setting.updated_by_user = request.user
                setting.save()
            return Response({'message': 'Active edition updated'})
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)
