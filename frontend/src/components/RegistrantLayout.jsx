import React, { useState, useEffect } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  Calendar, 
  User, 
  Settings, 
  ChevronLeft, 
  ChevronRight, 
  LogOut 
} from 'lucide-react';
import axios from 'axios';
import './RegistrantLayout.css';

const RegistrantLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [themeColor, setThemeColor] = useState('#4ecdc4');
  const navigate = useNavigate();

  useEffect(() => {
    fetchActiveEvent();
  }, []);

  const fetchActiveEvent = async () => {
    try {
      const eventsRes = await axios.get('http://localhost:8000/api/events/');
      const active = eventsRes.data.find(e => e.is_currently_active);
      if (active) {
        const color = getTemplateColor(active.event_template_name);
        setThemeColor(color);
        document.documentElement.style.setProperty('--theme-color', color);
        document.documentElement.style.setProperty('--theme-color-rgb', hexToRgb(color));
        document.documentElement.style.setProperty('--theme-color-alt', color + 'aa'); // semi-transparent
      }
    } catch (error) {
      console.error('Error fetching active event:', error);
    }
  };

  const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : '78, 205, 196';
  };

  const getTemplateColor = (name) => {
    if (!name) return '#4ecdc4';
    const key = name.toLowerCase();
    if (key.includes('conference')) return '#4ecdc4';
    if (key.includes('workshop')) return '#f59e0b';
    if (key.includes('festival')) return '#10b981';
    return '#6366f1';
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const menuItems = [
    { name: 'Dashboard', path: '/registrant/dashboard', icon: LayoutDashboard },
    { name: 'My Registrations', path: '/registrant/registrations', icon: FileText },
    { name: 'Events', path: '/registrant/events', icon: Calendar },
    { name: 'Profile', path: '/registrant/profile', icon: User },
    { name: 'Settings', path: '/registrant/settings', icon: Settings },
  ];

  return (
    <div className="registrant-layout">
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <h2>Efatha Events</h2>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="toggle-btn">
            {sidebarOpen ? <ChevronLeft /> : <ChevronRight />}
          </button>
        </div>
        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <Link key={item.name} to={item.path} className="nav-item">
              <item.icon className="nav-icon" />
              {sidebarOpen && <span className="text">{item.name}</span>}
            </Link>
          ))}
        </nav>
        <div className="sidebar-footer">
          <button onClick={handleLogout} className="logout-btn">
            <LogOut className="nav-icon" />
            {sidebarOpen && <span className="text">Logout</span>}
          </button>
        </div>
      </aside>
      <main className={`main-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        <Outlet />
      </main>
    </div>
  );
};

export default RegistrantLayout;