import { useState, useEffect } from 'react';

const initialVehicles = [
  { id:1, name:'Kamion A1', plate:'E12-345-A', driver:'Marko Nikolić', lat:44.77, lng:17.19, speed:82, fuel:68, status:'active', location:'M-17, Banja Luka → Doboj', color:'#00d4aa', km:342 },
  { id:2, name:'Kamion B2', plate:'E56-789-B', driver:'Petar Jović', lat:44.54, lng:18.67, speed:0, fuel:45, status:'paused', location:'Parking, Doboj centar', color:'#f0a500', km:218 },
  { id:3, name:'Kamion C3', plate:'E23-456-C', driver:'Milan Savić', lat:44.20, lng:17.91, speed:71, fuel:82, status:'active', location:'M-5, Travnik', color:'#00d4aa', km:410 },
  { id:4, name:'Kamion D4', plate:'E78-012-D', driver:'Nikola Đurić', lat:44.87, lng:16.68, speed:95, fuel:31, status:'alert', location:'M-4, Prijedor', color:'#e05c5c', km:567 },
  { id:5, name:'Kamion E5', plate:'E34-567-E', driver:'Srđan Kovač', lat:44.42, lng:18.42, speed:64, fuel:77, status:'active', location:'A1, Zenica', color:'#00d4aa', km:310 },
];

const initialAlerts = [
  { type:'danger', title:'Prebrza vožnja — Kamion D4', desc:'Vozač Nikola Đurić vozi 95 km/h na dionici gdje je ograničenje 80 km/h. Lokacija: M-4, Prijedor.', time:'Prije 3 min' },
  { type:'warn', title:'Nivo goriva nizak — Kamion D4', desc:'Gorivo na 31%. Preporučuje se punjenje na sljedećoj stanici. Procjena: ~120 km autonomije.', time:'Prije 8 min' },
  { type:'warn', title:'Kamion B2 stoji duže od 45 min', desc:'Vozač Petar Jović parkiran u centru Doboja. Planirani polazak bio je u 11:30.', time:'Prije 12 min' },
  { type:'info', title:'Kamion A1 — ruta izmijenjena', desc:'Automatska rerouting zbog gužve na magistrali. Nova procjena dolaska: 14:45.', time:'Prije 22 min' },
];

const initialHistory = [
  { date:'Danas 06:15', route:'Banja Luka → Sarajevo', dist:'264 km', time:'3h 12min', fuel:'24.1 L' },
  { date:'Danas 07:00', route:'Prijedor → Banja Luka', dist:'98 km', time:'1h 10min', fuel:'8.8 L' },
  { date:'Jučer 15:30', route:'Sarajevo → Mostar', dist:'128 km', time:'1h 45min', fuel:'11.2 L' },
  { date:'Jučer 09:00', route:'Doboj → Tuzla', dist:'74 km', time:'58min', fuel:'6.9 L' },
  { date:'Jučer 07:15', route:'Zenica → Sarajevo', dist:'76 km', time:'55min', fuel:'7.1 L' },
];

export function useFleet() {
  const [vehicles, setVehicles] = useState(initialVehicles);
  const [alerts, setAlerts] = useState(initialAlerts);
  const [history, setHistory] = useState(initialHistory);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    const simulateMovement = () => {
      setVehicles(prevVehicles => prevVehicles.map(v => {
        if (v.status === 'active') {
          return {
            ...v,
            lat: v.lat + (Math.random() - 0.5) * 0.008,
            lng: v.lng + (Math.random() - 0.5) * 0.008,
            speed: Math.max(50, Math.min(110, v.speed + (Math.random() - 0.5) * 10)),
            km: v.km + Math.round(v.speed / 120)
          };
        }
        return v;
      }));
    };

    const timer = setInterval(simulateMovement, 4000);
    return () => clearInterval(timer);
  }, []);

  const getFleetStats = () => {
    return {
      active: vehicles.filter(v => v.status === 'active').length,
      paused: vehicles.filter(v => v.status === 'paused').length,
      alertsCount: vehicles.filter(v => v.status === 'alert').length,
      totalKm: vehicles.reduce((acc, v) => acc + v.km, 0),
    };
  };

  return {
    vehicles,
    alerts,
    history,
    selectedId,
    setSelectedId,
    stats: getFleetStats(),
  };
}
