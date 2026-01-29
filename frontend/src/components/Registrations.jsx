import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FileText, UserCheck, X, Eye, Trash2, Download } from 'lucide-react';

const Registrations = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRegistration, setSelectedRegistration] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    try {
      console.log('Fetching registrations...');
      const token = localStorage.getItem('token');
      // Note: This endpoint might not exist yet, we'll need to create it
      const response = await axios.get('http://localhost:8000/api/registrations/', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const registrationsData = response.data.results || response.data;
      setRegistrations(registrationsData);
    } catch (error) {
      console.error('Error fetching registrations:', error);
      // For now, set empty array if endpoint doesn't exist
      setRegistrations([]);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (registration) => {
    setSelectedRegistration(registration);
    setShowDetailsModal(true);
  };

  const handleCancelRegistration = async (registrationId) => {
    if (window.confirm('Are you sure you want to cancel this registration?')) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:8000/api/registrations/${registrationId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchRegistrations(); // Refresh the list
      } catch (error) {
        console.error('Error canceling registration:', error);
      }
    }
  };

  const exportToCSV = () => {
    const csvContent = [
      ['Event', 'User', 'Email', 'Registration Date', 'Status'],
      ...registrations.map(reg => [
        reg.event_title,
        reg.user_name,
        reg.user_email,
        new Date(reg.registration_date).toLocaleDateString(),
        reg.status || 'Confirmed'
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'registrations.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 100%)',
      padding: '20px',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '20px'
      }}>
        {/* Header Bento Box */}
        <div style={{
          gridColumn: '1 / -1',
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(20px)',
          borderRadius: '24px',
          padding: '30px',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
          animation: 'fadeInUp 0.6s ease-out'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
            <div>
              <h1 style={{
                margin: '0 0 8px 0',
                color: 'white',
                fontSize: '2.5rem',
                fontWeight: '700',
                textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
              }}>
                Registrations Management
              </h1>
              <p style={{
                margin: 0,
                color: 'rgba(255, 255, 255, 0.8)',
                fontSize: '1.1rem',
                fontWeight: '400'
              }}>
                Manage and monitor event registrations
              </p>
            </div>
            <button
              onClick={exportToCSV}
              style={{
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                color: 'white',
                border: 'none',
                padding: '16px 24px',
                borderRadius: '16px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontSize: '1rem',
                fontWeight: '600',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: '0 8px 25px rgba(16, 185, 129, 0.3)',
                transform: 'translateY(0)',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-4px)';
                e.target.style.boxShadow = '0 12px 35px rgba(16, 185, 129, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 8px 25px rgba(16, 185, 129, 0.3)';
              }}
            >
              <Download size={20} style={{ position: 'relative', zIndex: 1 }} />
              <span style={{ position: 'relative', zIndex: 1 }}>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Stats Bento Boxes */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(20px)',
          borderRadius: '20px',
          padding: '25px',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
          animation: 'fadeInUp 0.6s ease-out 0.1s both',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: '-50%',
            right: '-50%',
            width: '200%',
            height: '200%',
            background: 'radial-gradient(circle, rgba(16, 185, 129, 0.1) 0%, transparent 70%)',
            animation: 'float 6s ease-in-out infinite'
          }}></div>
          <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
            <div style={{
              width: '60px',
              height: '60px',
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 15px',
              boxShadow: '0 8px 25px rgba(16, 185, 129, 0.3)',
              animation: 'bounce 2s ease-in-out infinite'
            }}>
              <FileText size={30} color="white" />
            </div>
            <h3 style={{
              margin: '0 0 5px 0',
              color: 'white',
              fontSize: '2.5rem',
              fontWeight: '700',
              textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
            }}>
              {registrations.length}
            </h3>
            <p style={{
              margin: 0,
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '1rem',
              fontWeight: '500'
            }}>
              Total Registrations
            </p>
          </div>
        </div>

        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(20px)',
          borderRadius: '20px',
          padding: '25px',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
          animation: 'fadeInUp 0.6s ease-out 0.2s both',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: '-50%',
            right: '-50%',
            width: '200%',
            height: '200%',
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
            animation: 'float 6s ease-in-out infinite reverse'
          }}></div>
          <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
            <div style={{
              width: '60px',
              height: '60px',
              background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 15px',
              boxShadow: '0 8px 25px rgba(59, 130, 246, 0.3)',
              animation: 'bounce 2s ease-in-out infinite 0.5s'
            }}>
              <UserCheck size={30} color="white" />
            </div>
            <h3 style={{
              margin: '0 0 5px 0',
              color: 'white',
              fontSize: '2.5rem',
              fontWeight: '700',
              textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
            }}>
              {registrations.filter(r => r.status !== 'cancelled').length}
            </h3>
            <p style={{
              margin: 0,
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '1rem',
              fontWeight: '500'
            }}>
              Active Registrations
            </p>
          </div>
        </div>

        {/* Registrations List Bento Box */}
        <div style={{
          gridColumn: '1 / -1',
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(20px)',
          borderRadius: '24px',
          padding: '30px',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
          animation: 'fadeInUp 0.6s ease-out 0.3s both'
        }}>
          <h3 style={{
            margin: '0 0 25px 0',
            color: 'white',
            fontSize: '1.8rem',
            fontWeight: '600',
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
          }}>
            Registrations List
          </h3>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
              <div style={{
                width: '50px',
                height: '50px',
                border: '4px solid rgba(16, 185, 129, 0.3)',
                borderTop: '4px solid #10b981',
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
                Loading registrations...
              </p>
            </div>
          ) : registrations.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '80px 20px',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '16px',
              border: '2px dashed rgba(255, 255, 255, 0.2)'
            }}>
              <div style={{
                width: '80px',
                height: '80px',
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 25px',
                boxShadow: '0 8px 25px rgba(16, 185, 129, 0.3)',
                animation: 'pulse 2s ease-in-out infinite'
              }}>
                <FileText size={40} color="white" />
              </div>
              <h4 style={{
                margin: '0 0 10px 0',
                color: 'white',
                fontSize: '1.5rem',
                fontWeight: '600'
              }}>
                No Registrations Found
              </h4>
              <p style={{
                margin: 0,
                color: 'rgba(255, 255, 255, 0.7)',
                fontSize: '1rem'
              }}>
                No registrations have been made yet.
              </p>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '20px' }}>
              {registrations.map((registration, index) => (
                <div key={registration.id} style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(10px)',
                  padding: '20px',
                  borderRadius: '16px',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  cursor: 'pointer',
                  animation: `fadeInUp 0.6s ease-out ${0.4 + index * 0.1}s both`,
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-4px)';
                  e.target.style.boxShadow = '0 12px 35px rgba(0, 0, 0, 0.2)';
                  e.target.style.borderColor = 'rgba(16, 185, 129, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                }}
                >
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '4px',
                    height: '100%',
                    background: registration.status === 'cancelled' ? '#ef4444' : '#10b981',
                    borderRadius: '0 4px 4px 0'
                  }}></div>
                  <div style={{ flex: 1, marginLeft: '20px' }}>
                    <h4 style={{
                      margin: '0 0 8px 0',
                      color: 'white',
                      fontSize: '1.3rem',
                      fontWeight: '600',
                      textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)'
                    }}>
                      {registration.event_title || 'Event Title'}
                    </h4>
                    <p style={{
                      margin: '0 0 4px 0',
                      color: 'rgba(255, 255, 255, 0.7)',
                      fontSize: '1rem'
                    }}>
                      👤 {registration.user_name || 'User Name'} • 📧 {registration.user_email || 'user@example.com'}
                    </p>
                    <p style={{
                      margin: '0',
                      color: 'rgba(255, 255, 255, 0.6)',
                      fontSize: '0.9rem'
                    }}>
                      📅 Registered on {registration.registration_date ? new Date(registration.registration_date).toLocaleDateString() : 'Date'}
                    </p>
                  </div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '15px'
                  }}>
                    <div style={{
                      padding: '6px 16px',
                      borderRadius: '20px',
                      fontSize: '0.85rem',
                      fontWeight: '600',
                      background: registration.status === 'cancelled'
                        ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
                        : 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                      color: 'white',
                      boxShadow: `0 4px 15px ${registration.status === 'cancelled' ? 'rgba(239, 68, 68, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`
                    }}>
                      {registration.status === 'cancelled' ? '❌ Cancelled' : '✅ Confirmed'}
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={() => handleViewDetails(registration)}
                        style={{
                          background: 'rgba(59, 130, 246, 0.2)',
                          border: '1px solid rgba(59, 130, 246, 0.3)',
                          borderRadius: '8px',
                          padding: '8px',
                          cursor: 'pointer',
                          color: '#3b82f6',
                          transition: 'all 0.2s',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.background = 'rgba(59, 130, 246, 0.3)';
                          e.target.style.transform = 'scale(1.1)';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.background = 'rgba(59, 130, 246, 0.2)';
                          e.target.style.transform = 'scale(1)';
                        }}
                      >
                        <Eye size={16} />
                      </button>
                      {registration.status !== 'cancelled' && (
                        <button
                          onClick={() => handleCancelRegistration(registration.id)}
                          style={{
                            background: 'rgba(239, 68, 68, 0.2)',
                            border: '1px solid rgba(239, 68, 68, 0.3)',
                            borderRadius: '8px',
                            padding: '8px',
                            cursor: 'pointer',
                            color: '#ef4444',
                            transition: 'all 0.2s',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.background = 'rgba(239, 68, 68, 0.3)';
                            e.target.style.transform = 'scale(1.1)';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.background = 'rgba(239, 68, 68, 0.2)';
                            e.target.style.transform = 'scale(1)';
                          }}
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Details Modal */}
      {showDetailsModal && selectedRegistration && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          backdropFilter: 'blur(10px)'
        }}>
          <div style={{
            background: 'rgba(26, 26, 46, 0.95)',
            padding: '30px',
            borderRadius: '20px',
            width: '500px',
            maxWidth: '90vw',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)',
            animation: 'modalSlideIn 0.3s ease-out'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
              <h2 style={{ margin: 0, color: '#10b981', fontSize: '1.5rem' }}>Registration Details</h2>
              <button
                onClick={() => setShowDetailsModal(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#888',
                  cursor: 'pointer',
                  padding: '5px',
                  borderRadius: '50%',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.1)'}
                onMouseLeave={(e) => e.target.style.background = 'none'}
              >
                <X size={24} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{
                background: 'rgba(255, 255, 255, 0.05)',
                padding: '20px',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <h3 style={{ margin: '0 0 15px 0', color: 'white', fontSize: '1.2rem' }}>
                  {selectedRegistration.event_title || 'Event Title'}
                </h3>
                <div style={{ display: 'grid', gap: '10px', fontSize: '0.95rem' }}>
                  <p style={{ margin: 0, color: 'rgba(255, 255, 255, 0.8)' }}>
                    <strong style={{ color: 'white' }}>User:</strong> {selectedRegistration.user_name || 'User Name'}
                  </p>
                  <p style={{ margin: 0, color: 'rgba(255, 255, 255, 0.8)' }}>
                    <strong style={{ color: 'white' }}>Email:</strong> {selectedRegistration.user_email || 'user@example.com'}
                  </p>
                  <p style={{ margin: 0, color: 'rgba(255, 255, 255, 0.8)' }}>
                    <strong style={{ color: 'white' }}>Registration Date:</strong> {selectedRegistration.registration_date ? new Date(selectedRegistration.registration_date).toLocaleString() : 'Date'}
                  </p>
                  <p style={{ margin: 0, color: 'rgba(255, 255, 255, 0.8)' }}>
                    <strong style={{ color: 'white' }}>Status:</strong>
                    <span style={{
                      marginLeft: '8px',
                      padding: '2px 8px',
                      borderRadius: '12px',
                      fontSize: '0.8rem',
                      background: selectedRegistration.status === 'cancelled' ? '#ef4444' : '#10b981',
                      color: 'white'
                    }}>
                      {selectedRegistration.status === 'cancelled' ? 'Cancelled' : 'Confirmed'}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '30px' }}>
              <button
                onClick={() => setShowDetailsModal(false)}
                style={{
                  padding: '12px 24px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '8px',
                  color: 'white',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.2)'}
                onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.1)'}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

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

        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-10px) rotate(5deg);
          }
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-10px);
          }
          60% {
            transform: translateY(-5px);
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.7;
          }
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes modalSlideIn {
          from {
            opacity: 0;
            transform: translateY(-20px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default Registrations;