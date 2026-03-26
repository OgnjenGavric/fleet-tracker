import React, { useState, useEffect } from 'react';

export default function Topbar({ activeCount, pausedCount, alertsCount }) {
  const [time, setTime] = useState('--:--:--');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('bs-BA', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    const timer = setInterval(updateClock, 1000);
    updateClock();
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="topbar">
      <div className="logo">Fleet<span>Track</span></div>
      <div className="topbar-stats">
        <div className="topbar-stat">
          <div className="dot green live-dot"></div>
          <span>Aktivna: <strong>{activeCount}</strong></span>
        </div>
        <div className="topbar-stat">
          <div className="dot orange"></div>
          <span>Pauza: <strong>{pausedCount}</strong></span>
        </div>
        <div className="topbar-stat">
          <div className="dot red"></div>
          <span>Upozorenja: <strong>{alertsCount}</strong></span>
        </div>
      </div>
      <div className="time-badge">{time}</div>
    </header>
  );
}
