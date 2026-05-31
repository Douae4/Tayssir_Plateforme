import React, { useState, useEffect } from 'react';
import { C } from '../constants/theme';
import { Card } from '../components/ui/Card';
import { SectionHeader } from '../components/ui/SectionHeader';

export const NotificationsView = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const response = await fetch('http://localhost:8000/api/notifications', {
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setNotifications(data.notifications || []);
      }
    } catch (err) {
      console.error("Error loading notifications:", err);
    } finally {
      setLoading(false);
    }
  };

  const markAllAsRead = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const response = await fetch('http://localhost:8000/api/notifications/read-all', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        fetchNotifications();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const markAsRead = async (id) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const response = await fetch(`http://localhost:8000/api/notifications/${id}/read`, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        fetchNotifications();
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Card>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <SectionHeader title="Centre de notifications"/>
        {notifications.some(n => !n.read) && (
          <button 
            onClick={markAllAsRead}
            style={{ 
              background: 'transparent', 
              border: 'none', 
              color: 'var(--color-primary)', 
              fontSize: '0.8rem', 
              fontWeight: 700, 
              cursor: 'pointer' 
            }}
          >
            Tout marquer comme lu
          </button>
        )}
      </div>
      
      {loading ? (
        <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
          Chargement...
        </div>
      ) : notifications.length === 0 ? (
        <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
          Aucune notification pour le moment.
        </div>
      ) : (
        <div style={{ display:"flex", flexDirection:"column", gap:0 }}>
          {notifications.map((n,i) => (
            <div 
              key={n.id} 
              onClick={() => !n.read && markAsRead(n.id)}
              style={{ 
                display:"flex", 
                gap:14, 
                padding:"14px 10px", 
                borderBottom: i<notifications.length-1 ? `1px solid var(--color-border)` : "none", 
                background: n.read ? "transparent" : 'var(--color-primary-light)', 
                borderRadius:8,
                cursor: n.read ? 'default' : 'pointer',
                transition: 'all 0.2s',
                alignItems: 'center'
              }}
            >
              <span style={{ fontSize:22, flexShrink:0 }}>{n.icon || '🔔'}</span>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13, fontWeight: n.read ? 400 : 700, color: 'var(--color-text-main)' }}>{n.text}</div>
                <div style={{ fontSize:11, color:'var(--color-text-muted)', marginTop:3 }}>
                  {new Date(n.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
              {!n.read && <div style={{ width:8, height:8, borderRadius:"50%", background:'#2563eb', flexShrink:0 }}/>}
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};
