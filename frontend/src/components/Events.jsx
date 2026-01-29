import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, Plus, X, Save, Edit, Trash2, Eye } from 'lucide-react';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [eventTemplates, setEventTemplates] = useState([]);
  const [currentActiveEvent, setCurrentActiveEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newEvent, setNewEvent] = useState({
    event_template: '',
    year: new Date().getFullYear(),
    location: '',
    start_at: '',
    end_at: '',
    is_active: true
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [eventsRes, templatesRes] = await Promise.all([
        axios.get('/api/events/'),
        axios.get('/api/event-templates/')
      ]);
      const normalize = (res) => {
        const d = res && res.data;
        if (Array.isArray(d)) return d;
        if (d && Array.isArray(d.results)) return d.results;
        if (d && Array.isArray(d.data)) return d.data;
        if (d && Array.isArray(d.events)) return d.events;
        return [];
      };

      const eventsData = normalize(eventsRes);
      const templatesData = normalize(templatesRes);

      setEvents(eventsData);
      setEventTemplates(templatesData);
      const active = (eventsData || []).find(e => e.is_currently_active) || null;
      setCurrentActiveEvent(active);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getTemplateColor = (name) => {
    if (!name) return '#6b7280';
    const key = name.toLowerCase();
    if (key.includes('conference')) return '#4ecdc4';
    if (key.includes('workshop')) return '#f59e0b';
    if (key.includes('festival')) return '#10b981';
    return '#6366f1';
  };

  const handleSetActiveEvent = async (id) => {
    try {
      await axios.post(`/api/events/${id}/set_active/`);
      await fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddEvent = async () => {
    try {
      await axios.post('/api/events/', newEvent);
      setShowAddModal(false);
      setNewEvent({ ...newEvent, event_template: '' });
      await fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <div style={{ width: 50, height: 50, border: '4px solid rgba(78,205,196,0.3)', borderTop: '4px solid #4ecdc4', borderRadius: '50%', margin: '0 auto 16px', animation: 'spin 1s linear infinite' }} />
          <p style={{ color: 'rgba(255,255,255,0.85)' }}>Loading events...</p>
        </div>
      );
    }

    if (!loading && events.length === 0) {
      return (
        <div style={{ textAlign: 'center', padding: '40px', background: 'rgba(255,255,255,0.03)', borderRadius: 12 }}>
          <Calendar size={48} color="#4ecdc4" />
          <h4 style={{ color: 'white' }}>No Events Found</h4>
          <p style={{ color: 'rgba(255,255,255,0.7)' }}>You haven't created any events yet. Click "Add Event" to get started!</p>
        </div>
      );
    }

    return (
      <div>
        {/* System Active Event */}
        {events.filter(e => e.is_currently_active).length > 0 && (
          <div style={{ marginBottom: 20 }}>
            <h3 style={{ color: 'white' }}>🟢 System Active Event</h3>
            <div style={{ display: 'grid', gap: 12 }}>
              {events.filter(e => e.is_currently_active).map((event) => (
                <div key={event.event_edition_id} style={{ background: 'rgba(16,185,129,0.06)', padding: 16, borderRadius: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ color: 'white', fontWeight: 600 }}>{event.event_template_name} {event.year}</div>
                      <div style={{ color: 'rgba(255,255,255,0.8)' }}>{event.location} • {new Date(event.start_at).toLocaleDateString()}</div>
                    </div>
                    <div style={{ background: getTemplateColor(event.event_template_name), color: 'white', padding: '6px 12px', borderRadius: 20 }}>System Active</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Other Events */}
        {events.filter(e => !e.is_currently_active).length > 0 && (
          <div>
            <h3 style={{ color: 'white' }}>📅 Other Events</h3>
            <div style={{ display: 'grid', gap: 12 }}>
              {events.filter(e => !e.is_currently_active).map((event) => (
                <div key={event.event_edition_id} style={{ background: 'rgba(255,255,255,0.02)', padding: 14, borderRadius: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ color: 'white', fontWeight: 600 }}>{event.event_template_name} {event.year}</div>
                    <div style={{ color: 'rgba(255,255,255,0.8)' }}>{event.location} • {new Date(event.start_at).toLocaleDateString()}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <div style={{ padding: '6px 12px', borderRadius: 20, background: event.is_active ? 'linear-gradient(135deg,#f59e0b,#d97706)' : 'rgba(255,255,255,0.03)', color: 'white' }}>{event.is_active ? '🟡 Event Active' : '⚪ Inactive'}</div>
                    {!event.is_currently_active && (
                      <button onClick={() => handleSetActiveEvent(event.event_edition_id)} style={{ padding: '8px 12px', borderRadius: 10, background: '#3b82f6', color: 'white', border: 'none', cursor: 'pointer' }}>Set as Active</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 100%)', padding: 20, fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        @keyframes spin { 0% { transform: rotate(0); } 100% { transform: rotate(360deg); } }
      `}</style>

      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div>
            <h1 style={{ margin: 0, color: 'white' }}>Events Management</h1>
            {currentActiveEvent && (
              <div style={{ marginTop: 8, color: '#10b981' }}>{currentActiveEvent.event_template_name} {currentActiveEvent.year} • {currentActiveEvent.location}</div>
            )}
          </div>
          <button onClick={() => setShowAddModal(true)} style={{ background: '#4ecdc4', color: 'white', border: 'none', padding: '10px 16px', borderRadius: 12, cursor: 'pointer' }}><Plus size={16} />&nbsp;Add Event</button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, marginBottom: 24 }}>
          <div style={{ background: 'rgba(255,255,255,0.06)', padding: 18, borderRadius: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 44, height: 44, borderRadius: 22, background: '#4ecdc4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Calendar color="white" /></div>
              <div>
                <div style={{ color: 'white', fontSize: 20, fontWeight: 700 }}>{events.length}</div>
                <div style={{ color: 'rgba(255,255,255,0.8)' }}>Total Events</div>
              </div>
            </div>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.06)', padding: 18, borderRadius: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 44, height: 44, borderRadius: 22, background: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Eye color="white" /></div>
              <div>
                <div style={{ color: 'white', fontSize: 20, fontWeight: 700 }}>{events.filter(e => e.is_active).length}</div>
                <div style={{ color: 'rgba(255,255,255,0.8)' }}>Active Events</div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.03)', padding: 20, borderRadius: 16 }}>
          <h3 style={{ color: 'white', marginTop: 0 }}>Events List</h3>
          {(() => {
            try {
              return renderContent();
            } catch (err) {
              console.error('Events render error:', err);
              return (
                <div style={{ padding: 20, borderRadius: 8, background: 'rgba(255,0,0,0.04)' }}>
                  <strong style={{ color: '#ff6b6b' }}>Error rendering events.</strong>
                  <div style={{ color: 'rgba(255,255,255,0.8)' }}>Check the console for details.</div>
                </div>
              );
            }
          })()}
        </div>
      </div>

      {/* Add Event Modal */}
      {showAddModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div style={{ background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 100%)', padding: 24, borderRadius: 16, width: 600, maxWidth: '95vw', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 20, background: '#4ecdc4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Plus color="white" size={20} />
                </div>
                <h2 style={{ margin: 0, color: 'white', fontSize: 24, fontWeight: 600 }}>Create New Event</h2>
              </div>
              <button onClick={() => setShowAddModal(false)} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', padding: 8, borderRadius: 8 }}>
                <X size={20} />
              </button>
            </div>
            <div style={{ display: 'grid', gap: 16 }}>
              <div>
                <label style={{ color: '#ddd', fontWeight: 500, marginBottom: 8, display: 'block' }}>Event Template</label>
                <select value={newEvent.event_template} onChange={(e) => setNewEvent({ ...newEvent, event_template: e.target.value })} style={{ width: '100%', padding: 12, borderRadius: 10, background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.1)', fontSize: 16 }}>
                  <option value="" style={{ background: '#1a1a2e', color: 'white' }}>Select a template</option>
                  {eventTemplates.map(t => <option key={t.id} value={t.id} style={{ background: '#1a1a2e', color: 'white' }}>{t.name}</option>)}
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={{ color: '#ddd', fontWeight: 500, marginBottom: 8, display: 'block' }}>Year</label>
                  <input type="number" value={newEvent.year} onChange={(e) => setNewEvent({ ...newEvent, year: parseInt(e.target.value || '') || new Date().getFullYear() })} style={{ width: '100%', padding: 12, borderRadius: 10, background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.1)', fontSize: 16 }} />
                </div>
                <div>
                  <label style={{ color: '#ddd', fontWeight: 500, marginBottom: 8, display: 'block' }}>Location</label>
                  <input type="text" value={newEvent.location} placeholder="e.g., Nairobi, Kenya" onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })} style={{ width: '100%', padding: 12, borderRadius: 10, background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.1)', fontSize: 16 }} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={{ color: '#ddd', fontWeight: 500, marginBottom: 8, display: 'block' }}>Start Date & Time</label>
                  <input type="datetime-local" value={newEvent.start_at} onChange={(e) => setNewEvent({ ...newEvent, start_at: e.target.value })} style={{ width: '100%', padding: 12, borderRadius: 10, background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.1)', fontSize: 16 }} />
                </div>
                <div>
                  <label style={{ color: '#ddd', fontWeight: 500, marginBottom: 8, display: 'block' }}>End Date & Time</label>
                  <input type="datetime-local" value={newEvent.end_at} onChange={(e) => setNewEvent({ ...newEvent, end_at: e.target.value })} style={{ width: '100%', padding: 12, borderRadius: 10, background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.1)', fontSize: 16 }} />
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12, background: 'rgba(255,255,255,0.03)', borderRadius: 10 }}>
                <input type="checkbox" checked={newEvent.is_active} onChange={(e) => setNewEvent({ ...newEvent, is_active: e.target.checked })} style={{ width: 18, height: 18 }} />
                <label style={{ color: '#ddd', fontWeight: 500 }}>Mark as active event</label>
              </div>

              <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
                <button onClick={() => setShowAddModal(false)} style={{ flex: 1, padding: 12, borderRadius: 10, background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', fontSize: 16, fontWeight: 500 }}>Cancel</button>
                <button onClick={handleAddEvent} style={{ flex: 1, padding: 12, borderRadius: 10, background: '#4ecdc4', color: 'white', border: 'none', cursor: 'pointer', fontSize: 16, fontWeight: 500 }}>Create Event</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Events;

