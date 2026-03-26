import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';

// Leaflet icon fix
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

function MapUpdater({ selectedVehicle }) {
  const map = useMap();
  
  useEffect(() => {
    if (selectedVehicle) {
      map.flyTo([selectedVehicle.lat, selectedVehicle.lng], 11, { animate: true });
    }
  }, [selectedVehicle, map]);

  return null;
}

const makeIcon = (color) => {
  const size = 14;
  return L.divIcon({
    html: `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${color};border:2px solid rgba(255,255,255,0.5);box-shadow:0 0 10px ${color}88;"></div>`,
    className: '',
    iconAnchor: [size/2, size/2]
  });
};

export default function MapView({ vehicles, selectedId, totalKm }) {
  const selectedVehicle = vehicles.find(v => v.id === selectedId);

  return (
    <main className="main">
      <MapContainer 
        center={[44.55, 17.8]} 
        zoom={8} 
        zoomControl={false} 
        style={{ width: '100%', height: '100%' }}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution="&copy; OpenStreetMap, CartoDB"
          maxZoom={19}
        />
        <MapUpdater selectedVehicle={selectedVehicle} />
        {vehicles.map(v => (
          <Marker 
            key={v.id} 
            position={[v.lat, v.lng]} 
            icon={makeIcon(v.color)}
          />
        ))}
      </MapContainer>

      <div className="map-overlay">
        {selectedVehicle && (
          <div className="overlay-card" id="selected-info">
            <div className="overlay-title">{selectedVehicle.name} — {selectedVehicle.plate}</div>
            <div className="overlay-stat">
              <span className="overlay-label">Brzina</span>
              <span className={`overlay-value ${selectedVehicle.status === 'alert' ? 'red' : selectedVehicle.speed > 0 ? 'green' : 'orange'}`}>
                {Math.round(selectedVehicle.speed)} km/h
              </span>
            </div>
            <div className="overlay-stat">
              <span className="overlay-label">Gorivo</span>
              <span className={`overlay-value ${selectedVehicle.fuel < 35 ? 'red' : selectedVehicle.fuel < 60 ? 'orange' : 'green'}`}>
                {Math.round(selectedVehicle.fuel)}%
              </span>
            </div>
            <div className="overlay-stat">
              <span className="overlay-label">Lokacija</span>
              <span className="overlay-value" style={{fontSize: '10px'}}>{selectedVehicle.location}</span>
            </div>
            <div className="overlay-stat">
              <span className="overlay-label">Vozač</span>
              <span className="overlay-value" style={{fontSize: '10px'}}>{selectedVehicle.driver}</span>
            </div>
          </div>
        )}

        <div className="overlay-card">
          <div className="overlay-title">Flota — pregled</div>
          <div className="overlay-stat">
            <span className="overlay-label">Ukupno km danas</span>
            <span className="overlay-value green">{totalKm.toLocaleString('bs-BA')} km</span>
          </div>
          <div className="overlay-stat">
            <span className="overlay-label">Avg. brzina</span>
            <span className="overlay-value">78 km/h</span>
          </div>
          <div className="overlay-stat">
            <span className="overlay-label">Potrošnja</span>
            <span className="overlay-value orange">34.2 L/100</span>
          </div>
        </div>
      </div>

      <div className="legend">
        <div className="legend-item"><div className="legend-dot" style={{background:'#00d4aa'}}></div>U vožnji</div>
        <div className="legend-item"><div className="legend-dot" style={{background:'#f0a500'}}></div>Stoji</div>
        <div className="legend-item"><div className="legend-dot" style={{background:'#e05c5c'}}></div>Upozorenje</div>
      </div>
    </main>
  );
}
