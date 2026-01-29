# Efatha Events System

A Django-based event registration system for the "Kambi Maalumu ya Maombi" camp.

## Features

- Event edition management
- Public registration with 17 Swahili fields
- Seat availability tracking
- CSV export for admins
- Email notifications (via Celery)
- High concurrency support

## Setup

1. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

2. The project is configured to use PostgreSQL. Ensure PostgreSQL is running and the database/user are set up as above.

3. Run migrations:
   ```bash
   python manage.py migrate
   ```

4. Superuser is already created: username `mzaliwa`, password `2003Mzaliwa`.

5. Run server:
   ```bash
   python manage.py runserver
   ```

6. For Celery:
   ```bash
   celery -A efatha_events worker -l info
   ```

## Frontend

The frontend is built with React and Vite, featuring enhanced UI/UX with glassmorphism, neumorphism, dark mode, motion animations, and minimalism.

To run the frontend:
```bash
cd frontend
npm run dev
```

The frontend will be available at `http://localhost:5173` and connects to the Django API at `http://127.0.0.1:8000`.

Features:
- Glassmorphism registration form
- Dark UI theme
- Motion animations with Framer Motion
- Responsive design
- API integration for event registration

## API Endpoints

- `GET /api/event/current` - Get active event edition
- `GET /api/events/<id>/seats-left` - Check seats left
- `POST /api/registrations` - Register for event
- `DELETE /api/registrations/<id>` - Cancel registration
- `GET /api/admin/export/<id>/csv` - Export registrations CSV
- `POST /api/admin/events` - Create event edition
- `PATCH /api/admin/settings/active` - Set active edition

## Testing

Run tests with:
```bash
python manage.py test
```

## Deployment

Use Gunicorn with gevent for production:
```bash
gunicorn efatha_events.wsgi:application --worker-class gevent --workers 4
```# Efatha-Events-System
