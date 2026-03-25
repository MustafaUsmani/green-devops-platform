import { useState, useEffect } from 'react';
import { 
  TrendingDown, 
  TrendingUp, 
  Clock, 
  Leaf, 
  DollarSign, 
  Zap,
  AlertCircle,
  ArrowRight
} from 'lucide-react';
import { 
  LineChart, Line, BarChart, Bar, AreaChart, Area, 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell 
} from 'recharts';
import { motion } from 'motion/react';
import { MetricData } from '../types';

const runtimeData = [
  { name: 'Mon', before: 450, after: 320 },
  { name: 'Tue', before: 480, after: 310 },
  { name: 'Wed', before: 420, after: 290 },
  { name: 'Thu', before: 510, after: 340 },
  { name: 'Fri', before: 460, after: 300 },
  { name: 'Sat', before: 380, after: 250 },
  { name: 'Sun', before: 400, after: 270 },
];

const efficiencyData = [
  { name: 'Frontend', gain: 32 },
  { name: 'API', gain: 45 },
  { name: 'Data', gain: 28 },
  { name: 'Auth', gain: 15 },
  { name: 'Worker', gain: 52 },
];

const carbonData = [
  { name: 'Week 1', value: 120 },
  { name: 'Week 2', value: 95 },
  { name: 'Week 3', value: 82 },
  { name: 'Week 4', value: 64 },
];

export default function Dashboard() {
  const [metrics, setMetrics] = useState<MetricData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const res = await fetch('/api/metrics');
        const data = await res.json();
        setMetrics(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchMetrics();
    const interval = setInterval(fetchMetrics, 5000);
    return () => clearInterval(interval);
  }, []);

  if (loading) return <div className="flex items-center justify-center h-64">Loading metrics...</div>;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Efficiency Dashboard</h2>
          <p className="text-slate-500">Real-time sustainability and performance metrics.</p>
        </div>
        <div className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full border border-green-100">
          <Zap className="w-4 h-4 fill-green-500" />
          <span className="text-sm font-semibold">AI Agents active: 5/5</span>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          title="Total CI Runtime" 
          value={`${Math.round(metrics?.totalRuntimeAfter || 0 / 60)}m`}
          subValue={`Before: ${Math.round(metrics?.totalRuntimeBefore || 0 / 60)}m`}
          icon={Clock}
          trend="-31%"
          color="blue"
        />
        <MetricCard 
          title="Carbon Savings" 
          value={`${metrics?.carbonSavings}%`}
          subValue="Reduction vs baseline"
          icon={Leaf}
          trend="+4.2%"
          color="green"
        />
        <MetricCard 
          title="Cost Savings" 
          value={`$${metrics?.costSavings}k`}
          subValue="Estimated monthly"
          icon={DollarSign}
          trend="+12%"
          color="amber"
        />
        <MetricCard 
          title="Pipelines Optimized" 
          value={metrics?.pipelinesOptimized.toString() || "0"}
          subValue="Last 30 days"
          icon={Zap}
          trend="+18"
          color="purple"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ChartContainer title="CI Runtime Trend (Seconds)" subtitle="Comparison of before and after AI optimization">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={runtimeData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              />
              <Line type="monotone" dataKey="before" stroke="#94A3B8" strokeWidth={2} dot={false} strokeDasharray="5 5" />
              <Line type="monotone" dataKey="after" stroke="#22C55E" strokeWidth={3} dot={{r: 4, fill: '#22C55E'}} activeDot={{r: 6}} />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>

        <ChartContainer title="Efficiency Gain by Project (%)" subtitle="Percentage reduction in compute resources">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={efficiencyData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} />
              <Tooltip 
                cursor={{fill: '#F1F5F9'}}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="gain" radius={[6, 6, 0, 0]}>
                {efficiencyData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.gain > 40 ? '#22C55E' : '#3B82F6'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* AI Insights */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-900">AI Optimization Insights</h3>
            <button className="text-sm font-semibold text-green-600 hover:text-green-700 flex items-center gap-1">
              View all <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-4">
            <InsightItem 
              type="success"
              title="Pipeline runtime reduced by 32% via caching"
              description="Docker layer caching was automatically enabled for the 'frontend-app' project, saving 45 seconds per build."
            />
            <InsightItem 
              type="info"
              title="Deployment shifted to low-carbon region"
              description="The 'api-service' was moved from us-central1 to europe-west1, reducing carbon footprint by 18%."
            />
            <InsightItem 
              type="warning"
              title="Inefficient resource usage detected"
              description="Project 'data-processor' is using 4x more memory than required. Optimization suggested."
            />
          </div>
        </div>

        {/* Alerts */}
        <div className="bg-slate-900 rounded-3xl p-8 text-white">
          <div className="flex items-center gap-2 mb-6">
            <AlertCircle className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-bold">Critical Alerts</h3>
          </div>
          <div className="space-y-6">
            <div className="border-l-2 border-amber-400 pl-4 py-1">
              <p className="text-sm font-semibold">High Carbon Region</p>
              <p className="text-xs text-slate-400 mt-1">Production cluster in 'asia-east1' is currently at peak carbon intensity.</p>
            </div>
            <div className="border-l-2 border-red-400 pl-4 py-1">
              <p className="text-sm font-semibold">Optimization Failed</p>
              <p className="text-xs text-slate-400 mt-1">Agent 'CodeRefactor' could not merge changes to 'auth-module' due to conflict.</p>
            </div>
            <button className="w-full py-3 bg-slate-800 hover:bg-slate-700 rounded-xl text-sm font-semibold transition-colors">
              Resolve All Issues
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, subValue, icon: Icon, trend, color }: any) {
  const colors: any = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    amber: "bg-amber-50 text-amber-600",
    purple: "bg-purple-50 text-purple-600",
  };

  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm"
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-2xl ${colors[color]}`}>
          <Icon className="w-6 h-6" />
        </div>
        <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${trend.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
          {trend.startsWith('+') ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {trend}
        </div>
      </div>
      <h4 className="text-slate-500 text-sm font-medium">{title}</h4>
      <div className="mt-1 flex items-baseline gap-2">
        <span className="text-2xl font-bold text-slate-900">{value}</span>
        <span className="text-xs text-slate-400 font-medium">{subValue}</span>
      </div>
    </motion.div>
  );
}

function ChartContainer({ title, subtitle, children }: any) {
  return (
    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-slate-900">{title}</h3>
        <p className="text-sm text-slate-500">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}

function InsightItem({ type, title, description }: any) {
  const icons: any = {
    success: <Leaf className="w-5 h-5 text-green-500" />,
    info: <Zap className="w-5 h-5 text-blue-500" />,
    warning: <AlertCircle className="w-5 h-5 text-amber-500" />,
  };

  return (
    <div className="flex gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
      <div className="mt-1">{icons[type]}</div>
      <div>
        <h4 className="text-sm font-bold text-slate-900">{title}</h4>
        <p className="text-xs text-slate-500 mt-1 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
