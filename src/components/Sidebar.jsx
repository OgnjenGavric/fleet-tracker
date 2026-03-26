import React, { useState } from 'react';
import VehicleCard from './VehicleCard';

export default function Sidebar({ vehicles, alerts, history, selectedId, onSelectVehicle }) {
  const [activeTab, setActiveTab] = useState('vehicles');

  return (
    <aside className="sidebar">
      <div className="tabs">
        <button className={`tab ${activeTab === 'vehicles' ? 'active' : ''}`} onClick={() => setActiveTab('vehicles')}>🚛 Vozila</button>
        <button className={`tab ${activeTab === 'alerts' ? 'active' : ''}`} onClick={() => setActiveTab('alerts')}>⚠️ Alarm</button>
        <button className={`tab ${activeTab === 'history' ? 'active' : ''}`} onClick={() => setActiveTab('history')}>📋 Istorija</button>
      </div>

      <div className={`panel ${activeTab === 'vehicles' ? 'active' : ''}`}>
        <div className="section-title">Flota — {vehicles.length} vozila</div>
        <div className="vehicles-list">
          {vehicles.map(v => (
            <VehicleCard
              key={v.id}
              vehicle={v}
              isSelected={selectedId === v.id}
              onSelect={() => onSelectVehicle(v.id)}
            />
          ))}
        </div>
      </div>

      <div className={`panel ${activeTab === 'alerts' ? 'active' : ''}`}>
        <div className="section-title">Aktivna upozorenja</div>
        <div className="alerts-list">
          {alerts.map((a, i) => (
            <div key={i} className={`alert-item ${a.type}`}>
              <div className="alert-title">{a.title}</div>
              <div className="alert-desc">{a.desc}</div>
              <div className="alert-time">{a.time}</div>
            </div>
          ))}
        </div>
      </div>

      <div className={`panel ${activeTab === 'history' ? 'active' : ''}`}>
        <div className="section-title">Istorija ruta — danas</div>
        <div className="history-list">
          {history.map((h, i) => (
            <div key={i} className="history-item">
              <div className="history-date">{h.date}</div>
              <div className="history-route">{h.route}</div>
              <div className="history-meta">
                <span>📏 {h.dist}</span>
                <span>⏱ {h.time}</span>
                <span>⛽ {h.fuel}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
