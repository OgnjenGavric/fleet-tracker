import React from 'react';
import Topbar from './components/Topbar';
import Sidebar from './components/Sidebar';
import MapView from './components/MapView';
import { useFleet } from './hooks/useFleet';

function App() {
  const { vehicles, alerts, history, selectedId, setSelectedId, stats } = useFleet();

  return (
    <div className="app">
      <Topbar 
        activeCount={stats.active} 
        pausedCount={stats.paused} 
        alertsCount={stats.alertsCount} 
      />
      <Sidebar 
        vehicles={vehicles} 
        alerts={alerts} 
        history={history} 
        selectedId={selectedId} 
        onSelectVehicle={setSelectedId} 
      />
      <MapView 
        vehicles={vehicles} 
        selectedId={selectedId} 
        totalKm={stats.totalKm} 
      />
    </div>
  );
}

export default App;
