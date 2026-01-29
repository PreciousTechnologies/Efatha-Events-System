from django.db.models import Count, Q
from rest_framework import viewsets, generics
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework.response import Response
from django.http import HttpResponse
import csv
from .models import EventEdition, EventTemplate
from .serializers import EventEditionSerializer, EventTemplateSerializer
from core.models import SystemSetting
from registrations.models import KambiRegistration


class CurrentEventAPIView(generics.RetrieveAPIView):
    serializer_class = EventEditionSerializer
    permission_classes = []  # Public

    def get_object(self):
        try:
            setting = SystemSetting.objects.get(id=1)
            return setting.active_event_edition
        except SystemSetting.DoesNotExist:
            return None


class EventEditionViewSet(viewsets.ModelViewSet):
    queryset = EventEdition.objects.all()
    serializer_class = EventEditionSerializer
    permission_classes = [IsAdminUser]

    def perform_create(self, serializer):
        # Set created_by_user to the current user
        serializer.save(created_by_user=self.request.user)

    def perform_update(self, serializer):
        instance = serializer.save()
        # If this event is being set as active, update the SystemSetting
        if instance.is_active:
            self._set_active_event(instance)

    def _set_active_event(self, event_edition):
        """Set the given event edition as the active one in SystemSetting"""
        setting, created = SystemSetting.objects.get_or_create(
            id=1,
            defaults={'updated_by_user': self.request.user}
        )
        setting.active_event_edition = event_edition
        setting.updated_by_user = self.request.user
        setting.save()

    @action(detail=True, methods=['post'])
    def set_active(self, request, pk=None):
        """Set this event edition as the active one"""
        event_edition = self.get_object()
        self._set_active_event(event_edition)
        # Also set is_active to True for this event
        event_edition.is_active = True
        event_edition.save()
        return Response({'message': f'{event_edition} set as active event'})


class SeatsLeftAPIView(generics.RetrieveAPIView):
    permission_classes = []  # Public

    def get(self, request, pk):
        try:
            edition = EventEdition.objects.annotate(
                occupied=Count('kambiregistration', filter=Q(kambiregistration__status='confirmed'))
            ).get(event_edition_id=pk)
            seats_left = edition.max_seats - edition.occupied
            return Response({'seats_left': max(0, seats_left)})
        except EventEdition.DoesNotExist:
            return Response({'error': 'Event edition not found'}, status=404)


class AdminExportCSVView(generics.RetrieveAPIView):
    permission_classes = [IsAdminUser]

    def get(self, request, pk):
        edition = get_object_or_404(EventEdition, event_edition_id=pk)
        registrations = KambiRegistration.objects.filter(event_edition=edition).select_related('user')

        response = HttpResponse(content_type='text/csv')
        response['Content-Disposition'] = f'attachment; filename="registrations_{edition.year}.csv"'

        writer = csv.writer(response)
        writer.writerow([
            'Registration ID', 'Jina la Mwanzo', 'Jina la Kati', 'Jina la Mwisho', 'Jinsia',
            'Tarehe ya Kuzaliwa', 'Ni Mwana Efatha', 'Amesoma Madarasa', 'Amebatizwa Maji',
            'Amepokea Roho Mtakatifu', 'Nchi Anayotoka', 'Mkoa wa Kiefatha', 'Kituo Eneo',
            'Zone Anayotoka', 'Cell Anayotoka', 'Jina la Mchungaji', 'Jina la Askofu',
            'Jina la Cell Leader', 'Simu', 'Email', 'Mahitaji Malazi', 'Mahitaji Chakula',
            'Picha Passport', 'Status', 'Registered At', 'Canceled At'
        ])

        for reg in registrations:
            writer.writerow([
                reg.registration_id, reg.jina_la_mwanzo, reg.jina_la_kati, reg.jina_la_mwisho,
                reg.jinsia, reg.tarehe_ya_kuzaliwa, reg.ni_mwana_efatha, reg.amesoma_madarasa,
                reg.amebatizwa_maji, reg.amepokea_roho_mtakatifu, reg.nchi_anayotoka,
                reg.mkoa_wa_kiefatha, reg.kituo_eneo, reg.zone_anayotoka, reg.cell_anayotoka,
                reg.jina_la_mchungaji, reg.jina_la_askofu, reg.jina_la_cell_leader, reg.simu,
                reg.email, reg.mahitaji_malazi, reg.mahitaji_chakula, reg.picha_passport,
                reg.status, reg.registered_at, reg.canceled_at
            ])

        return response


class CurrentEventAPIView(generics.RetrieveAPIView):
    serializer_class = EventEditionSerializer
    permission_classes = []  # Public

    def get_object(self):
        try:
            setting = SystemSetting.objects.get(id=1)
            return setting.active_event_edition
        except SystemSetting.DoesNotExist:
            return None


class EventEditionViewSet(viewsets.ModelViewSet):
    queryset = EventEdition.objects.all()
    serializer_class = EventEditionSerializer
    permission_classes = [IsAdminUser]


class SeatsLeftAPIView(generics.RetrieveAPIView):
    permission_classes = []  # Public

    def get(self, request, pk):
        try:
            edition = EventEdition.objects.annotate(
                occupied=Count('kambiregistration', filter=Q(kambiregistration__status='confirmed'))
            ).get(event_edition_id=pk)
            seats_left = edition.max_seats - edition.occupied
            return Response({'seats_left': max(0, seats_left)})
        except EventEdition.DoesNotExist:
            return Response({'error': 'Event edition not found'}, status=404)



class EventTemplateViewSet(viewsets.ModelViewSet):
    queryset = EventTemplate.objects.all()
    serializer_class = EventTemplateSerializer
    permission_classes = [IsAdminUser]
