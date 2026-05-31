import React, { useState, useEffect, useCallback, useRef } from 'react';
import { X, Bell, CheckCircle, MessageSquare, AlertCircle, Award, Briefcase } from 'lucide-react';

const ICON_MAP = {
  '🎓': { icon: Award, color: '#10b981', bg: 'rgba(16, 185, 129, 0.12)' },
  '❌': { icon: AlertCircle, color: '#ef4444', bg: 'rgba(239, 68, 68, 0.12)' },
  '💬': { icon: MessageSquare, color: '#6366f1', bg: 'rgba(99, 102, 241, 0.12)' },
  '📋': { icon: Briefcase, color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.12)' },
  '🎉': { icon: CheckCircle, color: '#10b981', bg: 'rgba(16, 185, 129, 0.12)' },
  '😔': { icon: AlertCircle, color: '#f97316', bg: 'rgba(249, 115, 22, 0.12)' },
  'default': { icon: Bell, color: '#6366f1', bg: 'rgba(99, 102, 241, 0.12)' },
};

const getIconConfig = (emoji) => ICON_MAP[emoji] || ICON_MAP['default'];

const Toast = ({ notification, onDismiss, index }) => {
  const [isExiting, setIsExiting] = useState(false);
  const config = getIconConfig(notification.icon);
  const IconComp = config.icon;

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExiting(true);
      setTimeout(() => onDismiss(notification.id), 400);
    }, 6000);
    return () => clearTimeout(timer);
  }, [notification.id, onDismiss]);

  const handleDismiss = () => {
    setIsExiting(true);
    setTimeout(() => onDismiss(notification.id), 400);
  };

  return (
    <div
      className={`toast-notification ${isExiting ? 'toast-exit' : 'toast-enter'}`}
      style={{ '--toast-index': index }}
      role="alert"
    >
      <div className="toast-accent" style={{ backgroundColor: config.color }} />
      <div className="toast-icon-wrapper" style={{ backgroundColor: config.bg }}>
        <IconComp size={18} style={{ color: config.color }} />
      </div>
      <div className="toast-content">
        <div className="toast-title">Nouvelle notification</div>
        <div className="toast-message">{notification.text}</div>
        <div className="toast-time">
          {new Date(notification.created_at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
      <button className="toast-close" onClick={handleDismiss} aria-label="Fermer">
        <X size={14} />
      </button>
    </div>
  );
};

export const ToastNotificationProvider = ({ user }) => {
  const [toasts, setToasts] = useState([]);
  const seenIdsRef = useRef(new Set());
  const lastCheckRef = useRef(Date.now());

  const dismissToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  useEffect(() => {
    if (!user) return;

    const checkNewNotifications = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;

        const response = await fetch('http://localhost:8000/api/notifications', {
          headers: {
            'Accept': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });
        if (!response.ok) return;

        const data = await response.json();
        const notifications = data.notifications || [];
        
        // On first load, just seed the seen set without showing toasts
        if (seenIdsRef.current.size === 0) {
          notifications.forEach(n => seenIdsRef.current.add(n.id));
          return;
        }

        // Find truly new unread notifications
        const newOnes = notifications.filter(n => 
          !n.read && 
          !seenIdsRef.current.has(n.id) &&
          new Date(n.created_at).getTime() > lastCheckRef.current - 30000
        );

        if (newOnes.length > 0) {
          newOnes.forEach(n => seenIdsRef.current.add(n.id));
          // Show max 3 toasts at a time
          setToasts(prev => [...newOnes.slice(0, 3), ...prev].slice(0, 5));
        }

        lastCheckRef.current = Date.now();
      } catch (err) {
        // Silently fail
      }
    };

    // Initial check (seed)
    checkNewNotifications();
    
    // Poll every 8 seconds
    const interval = setInterval(checkNewNotifications, 8000);
    return () => clearInterval(interval);
  }, [user]);

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map((toast, index) => (
        <Toast key={toast.id} notification={toast} onDismiss={dismissToast} index={index} />
      ))}
    </div>
  );
};
