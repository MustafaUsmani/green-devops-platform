import { useState, useEffect } from 'react';
import { 
  History, 
  Search, 
  Filter, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Terminal,
  ChevronRight,
  Cpu,
  GitBranch,
  Cloud,
  Shield
} from 'lucide-react';
import { motion } from 'motion/react';
import { AgentLog } from '../types';
import { cn } from '../lib/utils';
import { format } from 'date-fns';

export default function AgentActivity() {
  const [logs, setLogs] = useState<AgentLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    fetch('/api/agent-logs')
      .then(res => res.json())
      .then(data => {
        setLogs(data);
        setLoading(false);
      });
  }, []);

  const filteredLogs = filter === 'ALL' ? logs : logs.filter(l => l.agent.includes(filter));

  if (loading) return <div className="flex items-center justify-center h-64">Loading activity logs...</div>;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Agent Activity</h2>
          <p className="text-slate-500">Transparent log of all AI-driven optimizations.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-white border border-slate-200 rounded-xl p-1">
            {['ALL', 'Pipeline', 'Deployment', 'Code'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "px-4 py-1.5 rounded-lg text-sm font-semibold transition-all",
                  filter === f ? "bg-slate-900 text-white shadow-md" : "text-slate-500 hover:text-slate-900"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-slate-400" />
            <span className="text-sm font-bold text-slate-900">Recent Actions</span>
          </div>
          <span className="text-xs font-medium text-slate-500">{filteredLogs.length} events found</span>
        </div>

        <div className="divide-y divide-slate-100">
          {filteredLogs.map((log, index) => (
            <motion.div 
              key={log.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="p-6 hover:bg-slate-50 transition-colors group"
            >
              <div className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center border shadow-sm",
                    getAgentColor(log.agent)
                  )}>
                    {getAgentIcon(log.agent)}
                  </div>
                  {index !== filteredLogs.length - 1 && (
                    <div className="w-[2px] flex-1 bg-slate-100 my-2" />
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">{log.agent}</span>
                      <span className="text-slate-300">•</span>
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{log.status}</span>
                    </div>
                    <span className="text-xs text-slate-400 font-medium">
                      {format(new Date(log.timestamp), 'MMM d, yyyy • HH:mm:ss')}
                    </span>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    {log.action}
                  </p>
                  
                  <div className="flex items-center gap-4">
                    <button className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1">
                      <Terminal className="w-3 h-3" />
                      View Log Output
                    </button>
                    <button className="text-xs font-bold text-slate-400 hover:text-slate-600 flex items-center gap-1">
                      <ChevronRight className="w-3 h-3" />
                      Details
                    </button>
                  </div>
                </div>

                <div className="hidden md:block">
                  {log.status === 'SUCCESS' ? (
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-amber-500" />
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-100 text-center">
          <button className="text-sm font-bold text-slate-600 hover:text-slate-900">
            Load More Activity
          </button>
        </div>
      </div>
    </div>
  );
}

function getAgentIcon(name: string) {
  if (name.includes('Pipeline')) return <Cpu className="w-5 h-5" />;
  if (name.includes('Deployment')) return <Cloud className="w-5 h-5" />;
  if (name.includes('Code')) return <GitBranch className="w-5 h-5" />;
  if (name.includes('Compliance')) return <Shield className="w-5 h-5" />;
  return <Terminal className="w-5 h-5" />;
}

function getAgentColor(name: string) {
  if (name.includes('Pipeline')) return "bg-blue-50 text-blue-600 border-blue-100";
  if (name.includes('Deployment')) return "bg-purple-50 text-purple-600 border-purple-100";
  if (name.includes('Code')) return "bg-green-50 text-green-600 border-green-100";
  if (name.includes('Compliance')) return "bg-amber-50 text-amber-600 border-amber-100";
  return "bg-slate-50 text-slate-600 border-slate-100";
}
