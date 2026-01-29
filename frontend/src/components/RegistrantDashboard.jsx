import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FileText, Calendar } from 'lucide-react';
import './Dashboard.css';

const RegistrantDashboard = () => {
  const [stats, setStats] = useState({
    myRegistrations: 0,
    upcomingEvents: 0,
    recentEvents: []
  });
  const [activeEvent, setActiveEvent] = useState(null);
  const [themeColor, setThemeColor] = useState('#4ecdc4');

  useEffect(() => {
    fetchStats();
    fetchActiveEvent();
  }, []);

  const fetchActiveEvent = async () => {
    try {
      const eventsRes = await axios.get('http://localhost:8000/api/events/');
      const active = eventsRes.data.find(e => e.is_currently_active);
      if (active) {
        setActiveEvent(active);
        setThemeColor(getTemplateColor(active.event_template_name));
      }
    } catch (error) {
      console.error('Error fetching active event:', error);
    }
  };

  const getTemplateColor = (name) => {
    if (!name) return '#4ecdc4';
    const key = name.toLowerCase();
    if (key.includes('conference')) return '#4ecdc4';
    if (key.includes('workshop')) return '#f59e0b';
    if (key.includes('festival')) return '#10b981';
    return '#6366f1';
  };

  const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : '78, 205, 196';
  };

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };

      const [registrationsRes, eventsRes] = await Promise.all([
        axios.get('http://localhost:8000/api/registrations/', config),
        axios.get('http://localhost:8000/api/events/', config)
      ]);

      const user = JSON.parse(localStorage.getItem('user'));
      const myRegistrations = registrationsRes.data.filter(reg => reg.user === user.id);

      const now = new Date();
      const upcomingEvents = eventsRes.data.filter(event => new Date(event.start_at) > now).length;

      setStats({
        myRegistrations: myRegistrations.length,
        upcomingEvents,
        recentEvents: eventsRes.data.slice(0, 5)
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  return (
    <div className="dashboard" style={{ background: `linear-gradient(135deg, #0f0f23 0%, #1a1a2e 100%)` }}>
      <div className="dashboard-header">
        <h1 style={{ background: `linear-gradient(135deg, ${themeColor}, ${themeColor}aa)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
          Registrant Dashboard
        </h1>
        {activeEvent && (
          <p className="dashboard-subtitle" style={{ color: themeColor }}>
            Active Event: {activeEvent.event_template_name} {activeEvent.year} - {activeEvent.location}
          </p>
        )}
      </div>
      <div className="stats-grid">
        <div className="stat-card" style={{ borderColor: `rgba(${hexToRgb(themeColor)}, 0.1)` }}>
          <div className="stat-icon" style={{ background: `rgba(${hexToRgb(themeColor)}, 0.1)` }}>
            <FileText className="icon" style={{ color: themeColor }} />
          </div>
          <h3>My Registrations</h3>
          <p className="stat-number">{stats.myRegistrations}</p>
        </div>
        <div className="stat-card" style={{ borderColor: `rgba(${hexToRgb(themeColor)}, 0.1)` }}>
          <div className="stat-icon" style={{ background: `rgba(${hexToRgb(themeColor)}, 0.1)` }}>
            <Calendar className="icon" style={{ color: themeColor }} />
          </div>
          <h3>Upcoming Events</h3>
          <p className="stat-number">{stats.upcomingEvents}</p>
        </div>
      </div>
      <div className="recent-section">
        <h2 style={{ color: themeColor }}>Recent Events</h2>
        <div className="recent-list">
          {stats.recentEvents.map((event) => (
            <div key={event.event_edition_id} className="recent-item" style={{ borderLeftColor: themeColor }}>
              <p><strong>{event.event_template_name} {event.year}</strong></p>
              <small>{new Date(event.start_at).toLocaleDateString()} - {event.location}</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RegistrantDashboard;