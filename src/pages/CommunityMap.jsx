import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icon
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = new Icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

// Custom icons
const leakIcon = new Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

const inefficientIcon = new Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-gold.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

const CommunityMap = () => {
  const center = [28.6304, 77.2177]; // Connaught Place, New Delhi

  const leaks = [
    { id: 1, pos: [28.6290, 77.2190], name: "Inner Circle Valve", severity: "Critical" },
    { id: 2, pos: [28.6315, 77.2165], name: "Block B Pipe", severity: "Moderate" },
  ];

  const inefficientZones = [
    { id: 1, pos: [28.6304, 77.2177], radius: 200, name: "Central Park Area" },
  ];

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Community Map View</h2>
        <p className="text-slate-500 dark:text-slate-400">Real-time monitoring of water distribution network.</p>
      </div>

      <div className="flex-1 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden relative z-0">
        <MapContainer center={center} zoom={15} scrollWheelZoom={true} dragging={true} style={{ height: "100%", width: "100%" }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {leaks.map(leak => (
            <Marker key={leak.id} position={leak.pos} icon={leakIcon}>
              <Popup>
                <div className="p-1">
                  <h3 className="font-bold text-rose-600">{leak.name}</h3>
                  <p className="text-sm text-slate-600">Severity: {leak.severity}</p>
                  <button className="mt-2 text-xs bg-rose-100 text-rose-600 px-2 py-1 rounded font-medium">
                    View Details
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}

          {inefficientZones.map(zone => (
            <React.Fragment key={zone.id}>
              <Circle 
                center={zone.pos} 
                radius={zone.radius}
                pathOptions={{ color: '#f59e0b', fillColor: '#f59e0b', fillOpacity: 0.2 }}
              />
              <Marker position={zone.pos} icon={inefficientIcon}>
                <Popup>
                  <div className="p-1">
                    <h3 className="font-bold text-amber-600">{zone.name}</h3>
                    <p className="text-sm text-slate-600">Inefficient Usage Zone</p>
                  </div>
                </Popup>
              </Marker>
            </React.Fragment>
          ))}
        </MapContainer>
        
        {/* Legend Overlay */}
        <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur p-4 rounded-xl shadow-lg border border-slate-100 z-[1000]">
          <h4 className="text-xs font-bold text-slate-500 uppercase mb-2">Map Legend</h4>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500"></span>
              <span className="text-sm text-slate-700">Active Leak</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-amber-500"></span>
              <span className="text-sm text-slate-700">Inefficient Zone</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-blue-500"></span>
              <span className="text-sm text-slate-700">Normal Operation</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityMap;
