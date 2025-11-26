import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, Clock, Droplets, MapPin, CheckCircle, AlertOctagon } from 'lucide-react';
import clsx from 'clsx';

const alerts = [
  {
    id: 1,
    location: "Block A - Main Valve",
    wastage: "45 L/hr",
    time: "2 mins ago",
    status: "Critical",
    description: "Major pressure drop detected in main supply line. Immediate attention required.",
    coordinates: "28.6129, 77.2080"
  },
  {
    id: 2,
    location: "Garden Area North",
    wastage: "12 L/hr",
    time: "15 mins ago",
    status: "Moderate",
    description: "Continuous flow detected during scheduled downtime. Possible pipe burst.",
    coordinates: "28.6149, 77.2100"
  },
  {
    id: 3,
    location: "Parking Lot B",
    wastage: "5 L/hr",
    time: "3 hours ago",
    status: "Low",
    description: "Slow leak detected in sprinkler system.",
    coordinates: "28.6155, 77.2095"
  },
  {
    id: 4,
    location: "Block C - Floor 2",
    wastage: "8 L/hr",
    time: "5 hours ago",
    status: "Resolved",
    description: "Valve malfunction reported and fixed by maintenance team.",
    coordinates: "28.6135, 77.2085"
  }
];

const LeakageAlerts = () => {
  const navigate = useNavigate();

  const handleReportLeak = () => {
    // In a real app, this would open a modal or form
    alert("Report New Leak feature would open a form here.");
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Leakage Alerts</h2>
          <p className="text-slate-500 dark:text-slate-400">Real-time alerts and incident management.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-600 dark:text-slate-300 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700">
            Filter by Status
          </button>
          <button 
            onClick={handleReportLeak}
            className="px-4 py-2 bg-rose-500 text-white rounded-lg text-sm font-medium hover:bg-rose-600 shadow-lg shadow-rose-500/25"
          >
            Report New Leak
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {alerts.map((alert) => (
          <div 
            key={alert.id} 
            className={clsx(
              "bg-white p-6 rounded-2xl shadow-sm border transition-all hover:shadow-md",
              alert.status === "Critical" ? "border-rose-100 bg-rose-50/30" : 
              alert.status === "Resolved" ? "border-emerald-100 bg-emerald-50/30" : "border-slate-100"
            )}
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className={clsx(
                  "p-3 rounded-xl shrink-0",
                  alert.status === "Critical" ? "bg-rose-100 text-rose-600" :
                  alert.status === "Moderate" ? "bg-amber-100 text-amber-600" :
                  alert.status === "Resolved" ? "bg-emerald-100 text-emerald-600" : "bg-blue-100 text-blue-600"
                )}>
                  {alert.status === "Critical" ? <AlertOctagon className="w-6 h-6" /> :
                   alert.status === "Resolved" ? <CheckCircle className="w-6 h-6" /> :
                   <AlertTriangle className="w-6 h-6" />}
                </div>
                
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-lg font-bold text-slate-800">{alert.location}</h3>
                    <span className={clsx(
                      "text-xs px-2 py-0.5 rounded-full font-bold uppercase tracking-wide",
                      alert.status === "Critical" ? "bg-rose-100 text-rose-600" :
                      alert.status === "Moderate" ? "bg-amber-100 text-amber-600" :
                      alert.status === "Resolved" ? "bg-emerald-100 text-emerald-600" : "bg-blue-100 text-blue-600"
                    )}>
                      {alert.status}
                    </span>
                  </div>
                  <p className="text-slate-600 mb-3">{alert.description}</p>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4" />
                      {alert.time}
                    </div>
                    <div className="flex items-center gap-1.5 text-rose-500 font-medium">
                      <Droplets className="w-4 h-4" />
                      Est. Wastage: {alert.wastage}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4" />
                      {alert.coordinates}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex md:flex-col gap-2 shrink-0">
                <button 
                  onClick={() => navigate('/map')}
                  className="flex-1 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 text-sm font-medium hover:bg-slate-50"
                >
                  View on Map
                </button>
                {alert.status !== "Resolved" && (
                  <button className="flex-1 px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 shadow-lg shadow-primary/25">
                    Assign Team
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LeakageAlerts;
