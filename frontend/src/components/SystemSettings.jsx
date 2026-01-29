import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Settings, Save, RefreshCw, Database, Mail, Shield, Globe } from 'lucide-react';

const SystemSettings = () => {
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('general');

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      console.log('Fetching system settings...');
      const token = localStorage.getItem('token');
      // Note: This endpoint might not exist yet, we'll need to create it
      const response = await axios.get('http://localhost:8000/api/settings/', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSettings(response.data);
    } catch (error) {
      console.error('Error fetching settings:', error);
      // For now, set default settings
      setSettings({
        site_name: 'Efatha Events System',
        site_description: 'Event management platform',
        contact_email: 'admin@efathaevents.com',
        maintenance_mode: false,
        allow_registrations: true,
        email_notifications: true,
        max_registrations_per_event: 1000
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSettings = async () => {
    setSaving(true);
    try {
      const token = localStorage.getItem('token');
      await axios.put('http://localhost:8000/api/settings/', settings, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Show success message
      alert('Settings saved successfully!');
    } catch (error) {
      console.error('Error saving settings:', error);
      alert('Error saving settings. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleInputChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const tabs = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'system', label: 'System', icon: Database },
    { id: 'notifications', label: 'Notifications', icon: Mail },
    { id: 'security', label: 'Security', icon: Shield }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: '#e0e0e0', fontWeight: '600', fontSize: '1rem' }}>
                Site Name
              </label>
              <input
                type="text"
                value={settings.site_name || ''}
                onChange={(e) => handleInputChange('site_name', e.target.value)}
                placeholder="Enter site name"
                style={{
                  width: '100%',
                  padding: '12px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  color: 'white',
                  fontSize: '14px'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: '#e0e0e0', fontWeight: '600', fontSize: '1rem' }}>
                Site Description
              </label>
              <textarea
                value={settings.site_description || ''}
                onChange={(e) => handleInputChange('site_description', e.target.value)}
                placeholder="Enter site description"
                rows={3}
                style={{
                  width: '100%',
                  padding: '12px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  color: 'white',
                  fontSize: '14px',
                  resize: 'vertical'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: '#e0e0e0', fontWeight: '600', fontSize: '1rem' }}>
                Contact Email
              </label>
              <input
                type="email"
                value={settings.contact_email || ''}
                onChange={(e) => handleInputChange('contact_email', e.target.value)}
                placeholder="Enter contact email"
                style={{
                  width: '100%',
                  padding: '12px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  color: 'white',
                  fontSize: '14px'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: '#e0e0e0', fontWeight: '600', fontSize: '1rem' }}>
                Max Registrations Per Event
              </label>
              <input
                type="number"
                value={settings.max_registrations_per_event || ''}
                onChange={(e) => handleInputChange('max_registrations_per_event', parseInt(e.target.value))}
                placeholder="Enter maximum registrations"
                min="1"
                style={{
                  width: '100%',
                  padding: '12px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  color: 'white',
                  fontSize: '14px'
                }}
              />
            </div>
          </div>
        );

      case 'system':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <input
                type="checkbox"
                id="maintenance_mode"
                checked={settings.maintenance_mode || false}
                onChange={(e) => handleInputChange('maintenance_mode', e.target.checked)}
                style={{ width: '20px', height: '20px' }}
              />
              <label htmlFor="maintenance_mode" style={{ color: '#e0e0e0', cursor: 'pointer', fontSize: '1rem', fontWeight: '500' }}>
                Enable Maintenance Mode
              </label>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <input
                type="checkbox"
                id="allow_registrations"
                checked={settings.allow_registrations || false}
                onChange={(e) => handleInputChange('allow_registrations', e.target.checked)}
                style={{ width: '20px', height: '20px' }}
              />
              <label htmlFor="allow_registrations" style={{ color: '#e0e0e0', cursor: 'pointer', fontSize: '1rem', fontWeight: '500' }}>
                Allow New Registrations
              </label>
            </div>

            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '20px',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <h4 style={{ margin: '0 0 15px 0', color: 'white', fontSize: '1.1rem' }}>System Information</h4>
              <div style={{ display: 'grid', gap: '10px', fontSize: '0.9rem' }}>
                <p style={{ margin: 0, color: 'rgba(255, 255, 255, 0.8)' }}>
                  <strong style={{ color: 'white' }}>Version:</strong> 1.0.0
                </p>
                <p style={{ margin: 0, color: 'rgba(255, 255, 255, 0.8)' }}>
                  <strong style={{ color: 'white' }}>Environment:</strong> Production
                </p>
                <p style={{ margin: 0, color: 'rgba(255, 255, 255, 0.8)' }}>
                  <strong style={{ color: 'white' }}>Database:</strong> PostgreSQL
                </p>
              </div>
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <input
                type="checkbox"
                id="email_notifications"
                checked={settings.email_notifications || false}
                onChange={(e) => handleInputChange('email_notifications', e.target.checked)}
                style={{ width: '20px', height: '20px' }}
              />
              <label htmlFor="email_notifications" style={{ color: '#e0e0e0', cursor: 'pointer', fontSize: '1rem', fontWeight: '500' }}>
                Enable Email Notifications
              </label>
            </div>

            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '20px',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <h4 style={{ margin: '0 0 15px 0', color: 'white', fontSize: '1.1rem' }}>Notification Types</h4>
              <div style={{ display: 'grid', gap: '15px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <input type="checkbox" defaultChecked style={{ width: '16px', height: '16px' }} />
                  <label style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.95rem' }}>
                    New registration notifications
                  </label>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <input type="checkbox" defaultChecked style={{ width: '16px', height: '16px' }} />
                  <label style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.95rem' }}>
                    Event creation notifications
                  </label>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <input type="checkbox" style={{ width: '16px', height: '16px' }} />
                  <label style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.95rem' }}>
                    System maintenance alerts
                  </label>
                </div>
              </div>
            </div>
          </div>
        );

      case 'security':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '20px',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <h4 style={{ margin: '0 0 15px 0', color: 'white', fontSize: '1.1rem' }}>Security Settings</h4>
              <div style={{ display: 'grid', gap: '15px', fontSize: '0.9rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <input type="checkbox" defaultChecked style={{ width: '16px', height: '16px' }} />
                  <label style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                    Require strong passwords
                  </label>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <input type="checkbox" defaultChecked style={{ width: '16px', height: '16px' }} />
                  <label style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                    Enable two-factor authentication
                  </label>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <input type="checkbox" style={{ width: '16px', height: '16px' }} />
                  <label style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                    IP whitelist for admin access
                  </label>
                </div>
              </div>
            </div>

            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '20px',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <h4 style={{ margin: '0 0 15px 0', color: 'white', fontSize: '1.1rem' }}>Session Management</h4>
              <div style={{ display: 'grid', gap: '10px', fontSize: '0.9rem' }}>
                <p style={{ margin: 0, color: 'rgba(255, 255, 255, 0.8)' }}>
                  <strong style={{ color: 'white' }}>Session Timeout:</strong> 24 hours
                </p>
                <p style={{ margin: 0, color: 'rgba(255, 255, 255, 0.8)' }}>
                  <strong style={{ color: 'white' }}>Max Login Attempts:</strong> 5
                </p>
                <p style={{ margin: 0, color: 'rgba(255, 255, 255, 0.8)' }}>
                  <strong style={{ color: 'white' }}>Password Expiry:</strong> 90 days
                </p>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 100%)',
      padding: '20px',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '300px 1fr',
        gap: '30px'
      }}>
        {/* Sidebar */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(20px)',
          borderRadius: '20px',
          padding: '25px',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
          animation: 'fadeInUp 0.6s ease-out'
        }}>
          <h3 style={{
            margin: '0 0 25px 0',
            color: 'white',
            fontSize: '1.5rem',
            fontWeight: '600',
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
          }}>
            Settings
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 16px',
                  background: activeTab === tab.id ? 'rgba(78, 205, 196, 0.2)' : 'transparent',
                  border: 'none',
                  borderRadius: '12px',
                  color: activeTab === tab.id ? '#4ecdc4' : 'rgba(255, 255, 255, 0.8)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  textAlign: 'left',
                  fontSize: '1rem',
                  fontWeight: '500'
                }}
                onMouseEnter={(e) => {
                  if (activeTab !== tab.id) {
                    e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeTab !== tab.id) {
                    e.target.style.background = 'transparent';
                  }
                }}
              >
                <tab.icon size={20} />
                {tab.label}
              </button>
            ))}
          </div>

          <div style={{ marginTop: '30px' }}>
            <button
              onClick={handleSaveSettings}
              disabled={saving}
              style={{
                width: '100%',
                padding: '14px',
                background: saving ? 'rgba(78, 205, 196, 0.5)' : 'linear-gradient(135deg, #4ecdc4 0%, #44a08d 100%)',
                border: 'none',
                borderRadius: '12px',
                color: 'white',
                cursor: saving ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                fontSize: '1rem',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(78, 205, 196, 0.3)',
                transform: 'translateY(0)'
              }}
              onMouseEnter={(e) => {
                if (!saving) {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 20px rgba(78, 205, 196, 0.4)';
                }
              }}
              onMouseLeave={(e) => {
                if (!saving) {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(78, 205, 196, 0.3)';
                }
              }}
            >
              {saving ? <RefreshCw size={18} className="spinning" /> : <Save size={18} />}
              {saving ? 'Saving...' : 'Save Settings'}
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(20px)',
          borderRadius: '20px',
          padding: '30px',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
          animation: 'fadeInUp 0.6s ease-out 0.2s both'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
            <div>
              <h2 style={{
                margin: '0 0 8px 0',
                color: 'white',
                fontSize: '2rem',
                fontWeight: '700',
                textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
              }}>
                {tabs.find(tab => tab.id === activeTab)?.label} Settings
              </h2>
              <p style={{
                margin: 0,
                color: 'rgba(255, 255, 255, 0.8)',
                fontSize: '1rem'
              }}>
                Configure system settings and preferences
              </p>
            </div>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
              <div style={{
                width: '50px',
                height: '50px',
                border: '4px solid rgba(78, 205, 196, 0.3)',
                borderTop: '4px solid #4ecdc4',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite',
                margin: '0 auto 25px'
              }}></div>
              <p style={{
                margin: 0,
                color: 'rgba(255, 255, 255, 0.8)',
                fontSize: '1.1rem',
                fontWeight: '500'
              }}>
                Loading settings...
              </p>
            </div>
          ) : (
            renderTabContent()
          )}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

        * {
          box-sizing: border-box;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .spinning {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default SystemSettings;