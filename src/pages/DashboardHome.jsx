import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Droplets, AlertTriangle, Activity, TrendingDown, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import clsx from 'clsx';

const data = [
  { name: 'Mon', usage: 4000, wasted: 240 },
  { name: 'Tue', usage: 3000, wasted: 139 },
  { name: 'Wed', usage: 2000, wasted: 980 },
  { name: 'Thu', usage: 2780, wasted: 390 },
  { name: 'Fri', usage: 1890, wasted: 480 },
  { name: 'Sat', usage: 2390, wasted: 380 },
  { name: 'Sun', usage: 3490, wasted: 430 },
];

const MetricCard = ({ title, value, subtext, icon: Icon, trend, color }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-4">
      <div className={clsx("p-3 rounded-xl", color)}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      {trend && (
        <span className={clsx("flex items-center text-sm font-medium", trend > 0 ? "text-emerald-500" : "text-rose-500")}>
          {trend > 0 ? <ArrowUpRight className="w-4 h-4 mr-1" /> : <ArrowDownRight className="w-4 h-4 mr-1" />}
          {Math.abs(trend)}%
        </span>
      )}
    </div>
    <h3 className="text-slate-500 text-sm font-medium mb-1">{title}</h3>
    <p className="text-2xl font-bold text-slate-800">{value}</p>
    {subtext && <p className="text-slate-400 text-xs mt-2">{subtext}</p>}
  </div>
);

const DashboardHome = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Dashboard Overview</h2>
          <p className="text-slate-500 dark:text-slate-400">Welcome back, here's what's happening today.</p>
        </div>
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2 text-sm text-slate-600 dark:text-slate-300 font-medium">
          Last updated: Just now
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          title="Total Water Supplied" 
          value="124,500 L" 
          subtext="Daily average: 15,000 L"
          icon={Droplets} 
          color="bg-blue-500"
          trend={12}
        />
        <MetricCard 
          title="Water Wasted" 
          value="3,240 L" 
          subtext="2.6% of total supply"
          icon={TrendingDown} 
          color="bg-rose-500"
          trend={-5}
        />
        <MetricCard 
          title="Leakage Points" 
          value="4 Active" 
          subtext="2 critical requiring attention"
          icon={AlertTriangle} 
          color="bg-amber-500"
        />
        <MetricCard 
          title="Efficiency Score" 
          value="94.2%" 
          subtext="Top 10% of communities"
          icon={Activity} 
          color="bg-emerald-500"
          trend={2.4}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Weekly Water Consumption</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="usage" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={40} />
                <Bar dataKey="wasted" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Side Panel - Active Alerts */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-800">Active Leak Alerts</h3>
            <span className="bg-rose-100 text-rose-600 text-xs font-bold px-2 py-1 rounded-full">4 New</span>
          </div>
          
          <div className="space-y-4">
            {[
              { id: 1, loc: "Block A - Main Valve", time: "2 mins ago", severity: "Critical" },
              { id: 2, loc: "Garden Area North", time: "15 mins ago", severity: "Moderate" },
              { id: 3, loc: "Block C - Floor 2", time: "1 hour ago", severity: "Low" },
              { id: 4, loc: "Parking Lot B", time: "3 hours ago", severity: "Moderate" },
            ].map((alert) => (
              <div key={alert.id} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100 hover:bg-slate-100 transition-colors cursor-pointer">
                <div className={clsx(
                  "w-2 h-2 mt-2 rounded-full",
                  alert.severity === "Critical" ? "bg-rose-500" : 
                  alert.severity === "Moderate" ? "bg-amber-500" : "bg-blue-500"
                )}></div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-800">{alert.loc}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-slate-500">{alert.time}</span>
                    <span className={clsx(
                      "text-[10px] px-1.5 py-0.5 rounded font-medium",
                      alert.severity === "Critical" ? "bg-rose-100 text-rose-600" : 
                      alert.severity === "Moderate" ? "bg-amber-100 text-amber-600" : "bg-blue-100 text-blue-600"
                    )}>{alert.severity}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <button className="w-full mt-6 py-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors">
            View All Alerts
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
