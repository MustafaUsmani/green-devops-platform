import { useState, useEffect } from 'react';
import { 
  Cloud, 
  MapPin, 
  Leaf, 
  Zap, 
  AlertTriangle, 
  ArrowRight, 
  RefreshCw,
  Cpu,
  Database,
  Globe
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell 
} from 'recharts';
import { motion } from 'motion/react';
import { InfraData } from '../types';
import { cn } from '../lib/utils';

export default function Deployment() {
  const [data, setData] = useState<InfraData | null>(null);
  const [loading, setLoading] = useState(true);
  const [optimizing, setOptimizing] = useState(false);

  useEffect(() => {
    fetch('/api/infra')
      .then(res => res.json())
      .then(d => {
        setData(d);
        setLoading(false);
      });
  }, []);

  const handleOptimize = () => {
    setOptimizing(true);
    setTimeout(() => {
      setOptimizing(false);
      // Mock update
      if (data) {
        setData({
          ...data,
          currentRegion: data.recommendedRegion,
          recommendedRegion: "europe-north1"
        });
      }
    }, 3000);
  };

  if (loading || !data) return <div className="flex items-center justify-center h-64">Loading infrastructure data...</div>;

  const chartData = Object.entries(data.carbonIntensity).map(([region, intensity]) => ({
    region,
    intensity
  }));

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Cloud Infrastructure</h2>
          <p className="text-slate-500">Google Cloud optimization and carbon intensity tracking.</p>
        </div>
        <button 
          onClick={handleOptimize}
          disabled={optimizing}
          className={cn(
            "flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all",
            optimizing 
              ? "bg-slate-100 text-slate-400 cursor-not-allowed"
              : "bg-slate-900 text-white hover:bg-slate-800 shadow-xl shadow-slate-900/20"
          )}
        >
          {optimizing ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5 fill-amber-400 text-amber-400" />}
          {optimizing ? 'Optimizing Deployment...' : 'Optimize Deployment'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Current Status */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center">
                  <Cloud className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Current Deployment</h3>
                  <p className="text-sm text-slate-500">Google Cloud Run Service</p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <MapPin className="w-4 h-4 text-red-500" />
                  {data.currentRegion}
                </div>
                <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-bold">Primary Region</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <InfraStat icon={Cpu} label="CPU Utilization" value={`${data.usage.cpu}%`} color="blue" />
              <InfraStat icon={Database} label="Memory Usage" value={`${data.usage.memory}%`} color="purple" />
              <InfraStat icon={AlertTriangle} label="Idle Resources" value={data.usage.idleResources.toString()} color="amber" />
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-6">Carbon Intensity Comparison (gCO2eq/kWh)</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#E2E8F0" />
                  <XAxis type="number" hide />
                  <YAxis dataKey="region" type="category" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} width={100} />
                  <Tooltip 
                    cursor={{fill: '#F1F5F9'}}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="intensity" radius={[0, 6, 6, 0]} barSize={32}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.region === data.currentRegion ? '#EF4444' : entry.region === data.recommendedRegion ? '#22C55E' : '#94A3B8'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div className="space-y-8">
          <div className="bg-green-600 rounded-3xl p-8 text-white shadow-xl shadow-green-600/20 relative overflow-hidden">
            <Leaf className="absolute -right-4 -bottom-4 w-32 h-32 text-green-500/20 rotate-12" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <Globe className="w-5 h-5 text-green-200" />
                <span className="text-xs font-bold uppercase tracking-widest text-green-200">AI Recommendation</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Switch to {data.recommendedRegion}</h3>
              <p className="text-sm text-green-100 mb-6 leading-relaxed">
                This region currently has 72% lower carbon intensity than your current deployment.
              </p>
              <div className="bg-green-700/50 rounded-2xl p-4 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-green-200">Estimated Savings</span>
                  <span className="text-sm font-bold text-white">18%</span>
                </div>
                <div className="w-full h-1.5 bg-green-800 rounded-full overflow-hidden">
                  <div className="h-full bg-white w-[72%]" />
                </div>
              </div>
              <button 
                onClick={handleOptimize}
                className="w-full py-3 bg-white text-green-700 rounded-xl text-sm font-bold hover:bg-green-50 transition-colors"
              >
                Apply Recommendation
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Optimization History</h3>
            <div className="space-y-4">
              <HistoryItem date="Mar 24" action="Region Shift" result="-12kg CO2" />
              <HistoryItem date="Mar 22" action="Instance Resize" result="-$420/mo" />
              <HistoryItem date="Mar 20" action="Snapshot Cleanup" result="-$15/mo" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfraStat({ icon: Icon, label, value, color }: any) {
  const colors: any = {
    blue: "text-blue-600 bg-blue-50",
    purple: "text-purple-600 bg-purple-50",
    amber: "text-amber-600 bg-amber-50",
  };

  return (
    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-3 ${colors[color]}`}>
        <Icon className="w-4 h-4" />
      </div>
      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{label}</p>
      <p className="text-xl font-bold text-slate-900">{value}</p>
    </div>
  );
}

function HistoryItem({ date, action, result }: any) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
      <div>
        <p className="text-xs text-slate-400 font-bold">{date}</p>
        <p className="text-sm font-semibold text-slate-900">{action}</p>
      </div>
      <span className="text-xs font-bold text-green-600">{result}</span>
    </div>
  );
}
