import React from 'react';

export default function VehicleCard({ vehicle, isSelected, onSelect }) {
  const { name, plate, driver, speed, fuel, status, km } = vehicle;
  
  const statusLabels = {
    active: '● U vožnji',
    paused: '● Stoji',
    alert: '⚠ Upozorenje'
  };

  return (
    <div className={`vehicle-card ${isSelected ? 'selected' : ''}`} onClick={onSelect}>
      <div className="vc-header">
        <div className={`vc-icon ${status}`}>🚛</div>
        <div className="vc-name">{name}</div>
        <div className="vc-plate">{plate}</div>
      </div>
      <div style={{ marginBottom: '6px' }}>
        <span className={`status-badge ${status}`}>{statusLabels[status]}</span>
      </div>
      <div className="vc-details">
        <div className="vc-detail">Brzina: <span>{Math.round(speed)} km/h</span></div>
        <div className="vc-detail">Gorivo: <span>{Math.round(fuel)}%</span></div>
        <div className="vc-detail">Km danas: <span>{km}</span></div>
        <div className="vc-detail">Vozač: <span>{driver.split(' ')[0]}</span></div>
      </div>
    </div>
  );
}
