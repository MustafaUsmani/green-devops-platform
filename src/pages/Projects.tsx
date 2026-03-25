import { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Play, 
  ExternalLink, 
  CheckCircle2, 
  Clock, 
  XCircle,
  GitMerge,
  ChevronRight,
  MoreVertical
} from 'lucide-react';
import { motion } from 'motion/react';
import { Project } from '../types';
import { cn } from '../lib/utils';

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [runningId, setRunningId] = useState<number | null>(null);

  useEffect(() => {
    fetch('/api/projects')
      .then(res => res.json())
      .then(data => {
        setProjects(data);
        setLoading(false);
      });
  }, []);

  const runOptimization = async (id: number) => {
    setRunningId(id);
    await fetch('/api/run-agents', { method: 'POST' });
    setTimeout(() => {
      setRunningId(null);
      // In a real app, we'd refresh the list or show a toast
    }, 2000);
  };

  if (loading) return <div className="flex items-center justify-center h-64">Loading projects...</div>;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">GitLab Projects</h2>
          <p className="text-slate-500">Manage and optimize your connected repositories.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Filter projects..."
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 w-64"
            />
          </div>
          <button className="p-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50">
            <Filter className="w-5 h-5 text-slate-600" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {projects.map((project) => (
          <motion.div 
            key={project.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-md transition-all group"
          >
            <div className="flex flex-col lg:flex-row lg:items-center gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-green-600 transition-colors">
                    {project.name}
                  </h3>
                  <StatusBadge status={project.status} />
                </div>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    <span>Last Pipeline: <span className="text-slate-900 font-medium">{project.lastPipeline}</span></span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <GitMerge className="w-4 h-4" />
                    <span>Last Optimized: <span className="text-slate-900 font-medium">{project.lastOptimization}</span></span>
                  </div>
                  <div className="flex items-center gap-1.5 text-green-600 font-semibold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{project.carbonSaved} saved</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button 
                  onClick={() => runOptimization(project.id)}
                  disabled={runningId === project.id}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all",
                    runningId === project.id 
                      ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                      : "bg-green-500 text-white hover:bg-green-600 shadow-lg shadow-green-500/20"
                  )}
                >
                  {runningId === project.id ? (
                    <div className="w-4 h-4 border-2 border-slate-300 border-t-slate-500 rounded-full animate-spin" />
                  ) : (
                    <Play className="w-4 h-4 fill-current" />
                  )}
                  {runningId === project.id ? 'Optimizing...' : 'Run AI Agent'}
                </button>
                <button className="p-2.5 hover:bg-slate-50 rounded-xl border border-slate-200 text-slate-600">
                  <ExternalLink className="w-5 h-5" />
                </button>
                <button className="p-2.5 hover:bg-slate-50 rounded-xl text-slate-400">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Expanded Details Preview (Mock) */}
            <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-50 rounded-xl p-4">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Active MRs</p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-slate-900">3</span>
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-bold">2 AI-Tagged</span>
                </div>
              </div>
              <div className="bg-slate-50 rounded-xl p-4">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Pipeline Health</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 w-[92%]" />
                  </div>
                  <span className="text-sm font-bold text-slate-900">92%</span>
                </div>
              </div>
              <div className="bg-slate-50 rounded-xl p-4">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Cost Efficiency</p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-slate-900">A+</span>
                  <span className="text-xs text-green-600 font-bold">Optimal</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: Project['status'] }) {
  const configs = {
    success: { icon: CheckCircle2, text: 'Stable', class: 'bg-green-50 text-green-700 border-green-100' },
    running: { icon: Clock, text: 'Optimizing', class: 'bg-blue-50 text-blue-700 border-blue-100 animate-pulse' },
    failed: { icon: XCircle, text: 'Issue Detected', class: 'bg-red-50 text-red-700 border-red-100' },
  };

  const config = configs[status];
  const Icon = config.icon;

  return (
    <div className={cn("flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border", config.class)}>
      <Icon className="w-3.5 h-3.5" />
      {config.text}
    </div>
  );
}
