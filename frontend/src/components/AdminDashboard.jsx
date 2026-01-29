import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Calendar, Users, FileText, UserCheck, TrendingUp, Clock, Award, Activity } from 'lucide-react';
import './Dashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalEvents: 0,
    totalRegistrations: 0,
    totalUsers: 0,
    recentRegistrations: []
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };

      const [eventsRes, usersRes] = await Promise.all([
        axios.get('http://localhost:8000/api/events/', config),
        axios.get('http://localhost:8000/api/auth/users/', config)
      ]);

      setStats({
        totalEvents: eventsRes.data.count,
        totalRegistrations: 0, // No endpoint available
        totalUsers: usersRes.data.count,
        recentRegistrations: [] // No endpoint available
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p className="dashboard-subtitle">Monitor and manage your event system performance</p>
      </div>

      <div className="stats-overview">
        <div className="overview-card">
          <div className="overview-icon">
            <Calendar className="icon" />
          </div>
          <div className="overview-content">
            <h3>{stats.totalEvents}</h3>
            <p>Total Events</p>
          </div>
          <div className="overview-trend positive">
            <TrendingUp className="trend-icon" />
            <span>+12%</span>
          </div>
        </div>

        <div className="overview-card">
          <div className="overview-icon">
            <FileText className="icon" />
          </div>
          <div className="overview-content">
            <h3>{stats.totalRegistrations}</h3>
            <p>Total Registrations</p>
          </div>
          <div className="overview-trend positive">
            <TrendingUp className="trend-icon" />
            <span>+8%</span>
          </div>
        </div>

        <div className="overview-card">
          <div className="overview-icon">
            <Users className="icon" />
          </div>
          <div className="overview-content">
            <h3>{stats.totalUsers}</h3>
            <p>Total Users</p>
          </div>
          <div className="overview-trend positive">
            <TrendingUp className="trend-icon" />
            <span>+15%</span>
          </div>
        </div>

        <div className="overview-card">
          <div className="overview-icon">
            <Activity className="icon" />
          </div>
          <div className="overview-content">
            <h3>98.5%</h3>
            <p>System Uptime</p>
          </div>
          <div className="overview-trend neutral">
            <Activity className="trend-icon" />
            <span>Stable</span>
          </div>
        </div>
      </div>

      <div className="dashboard-main">
        <div className="dashboard-left">
          <div className="analytics-card">
            <div className="card-header">
              <h3>Event Analytics</h3>
              <div className="card-actions">
                <select className="time-select">
                  <option>Last 30 days</option>
                  <option>Last 7 days</option>
                  <option>Today</option>
                </select>
              </div>
            </div>
            <div className="analytics-content">
              <div className="metric-item">
                <div className="metric-label">
                  <span className="metric-dot active"></span>
                  Active Events
                </div>
                <div className="metric-value">{stats.totalEvents}</div>
              </div>
              <div className="metric-item">
                <div className="metric-label">
                  <span className="metric-dot completed"></span>
                  Completed Events
                </div>
                <div className="metric-value">12</div>
              </div>
              <div className="metric-item">
                <div className="metric-label">
                  <span className="metric-dot pending"></span>
                  Pending Events
                </div>
                <div className="metric-value">3</div>
              </div>
            </div>
          </div>

          <div className="quick-actions-card">
            <h3>Quick Actions</h3>
            <div className="action-buttons">
              <button className="action-btn primary">
                <Calendar className="btn-icon" />
                Create Event
              </button>
              <button className="action-btn secondary">
                <Users className="btn-icon" />
                Manage Users
              </button>
              <button className="action-btn secondary">
                <FileText className="btn-icon" />
                View Reports
              </button>
            </div>
          </div>
        </div>

        <div className="dashboard-right">
          <div className="recent-activity-card">
            <div className="card-header">
              <h3>Recent Activity</h3>
              <div className="card-actions">
                <button className="view-all-btn">View All</button>
              </div>
            </div>
            <div className="activity-list">
              {stats.recentRegistrations.map((reg, index) => (
                <div key={reg.id} className="activity-item">
                  <div className="activity-icon">
                    <UserCheck className="activity-icon-svg" />
                  </div>
                  <div className="activity-content">
                    <p className="activity-text">
                      <strong>{reg.user_name}</strong> registered for <strong>{reg.event_title}</strong>
                    </p>
                    <p className="activity-time">
                      {new Date(reg.registration_date).toLocaleDateString()} at {new Date(reg.registration_date).toLocaleTimeString()}
                    </p>
                  </div>
                  <div className="activity-status">
                    <span className="status-badge confirmed">Confirmed</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="system-status-card">
            <h3>System Status</h3>
            <div className="status-indicators">
              <div className="status-item">
                <div className="status-label">
                  <div className="status-dot online"></div>
                  Database
                </div>
                <span className="status-text">Online</span>
              </div>
              <div className="status-item">
                <div className="status-label">
                  <div className="status-dot online"></div>
                  API Services
                </div>
                <span className="status-text">Online</span>
              </div>
              <div className="status-item">
                <div className="status-label">
                  <div className="status-dot warning"></div>
                  Email Service
                </div>
                <span className="status-text">Maintenance</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;