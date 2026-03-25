import { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Download, 
  FileText, 
  CheckCircle2, 
  ArrowRight,
  Clock,
  User,
  GitPullRequest
} from 'lucide-react';
import { motion } from 'motion/react';
import { ReportData } from '../types';
import { cn } from '../lib/utils';

export default function Compliance() {
  const [report, setReport] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/report')
      .then(res => res.json())
      .then(d => {
        setReport(d);
        setLoading(false);
      });
  }, []);

  if (loading || !report) return <div className="flex items-center justify-center h-64">Loading compliance report...</div>;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Compliance & Reports</h2>
          <p className="text-slate-500">Audit-ready sustainability and governance reports.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all">
            <Download className="w-4 h-4" />
            Export JSON
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-900 border border-slate-900 rounded-xl text-sm font-bold text-white hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20">
            <FileText className="w-4 h-4" />
            Download PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Report Summary */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{report.summary}</h3>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Status: {report.complianceStatus}</p>
                </div>
              </div>
              <div className="px-4 py-1.5 bg-green-500 text-white text-xs font-bold rounded-full">
                VERIFIED
              </div>
            </div>

            <div className="p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <ReportStat label="Total Carbon Saved" value={report.totalCarbonSaved} />
                <ReportStat label="Efficiency Gain" value={report.efficiencyGain} />
                <ReportStat label="Top Project" value={report.topOptimizedProject} />
              </div>

              <div className="space-y-6">
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest">Optimization Breakdown</h4>
                <div className="space-y-4">
                  <BreakdownItem 
                    title="Codebase Optimizations" 
                    description="AI-driven refactoring of hot paths and SQL query optimization."
                    impact="-12% Compute"
                  />
                  <BreakdownItem 
                    title="Pipeline Efficiency" 
                    description="Global caching strategies and parallel job execution enabled."
                    impact="-24% Runtime"
                  />
                  <BreakdownItem 
                    title="Infrastructure Rightsizing" 
                    description="Automated deletion of idle snapshots and instance resizing."
                    impact="-15% Cost"
                  />
                  <BreakdownItem 
                    title="Green Region Migration" 
                    description="Shifted 80% of stateless workloads to low-carbon regions."
                    impact="-18% Carbon"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Compliance Sidebar */}
        <div className="space-y-8">
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-6">Governance Log</h3>
            <div className="space-y-6">
              <GovernanceItem 
                icon={GitPullRequest}
                title="MR-Only Policy"
                description="All AI changes were proposed via Merge Requests."
                status="Compliant"
              />
              <GovernanceItem 
                icon={User}
                title="Human-in-the-loop"
                description="All critical infra changes required manual approval."
                status="Compliant"
              />
              <GovernanceItem 
                icon={Clock}
                title="Audit Trail"
                description="Full history of agent actions preserved in activity log."
                status="Compliant"
              />
            </div>
          </div>

          <div className="bg-slate-900 rounded-3xl p-8 text-white">
            <h3 className="text-lg font-bold mb-4">Ready for Audit?</h3>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              This report contains all necessary data for ESG reporting and internal technical audits.
            </p>
            <button className="w-full py-3 bg-green-500 hover:bg-green-600 rounded-xl text-sm font-bold transition-all">
              Generate Audit Package
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ReportStat({ label, value }: any) {
  return (
    <div>
      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{label}</p>
      <p className="text-2xl font-bold text-slate-900">{value}</p>
    </div>
  );
}

function BreakdownItem({ title, description, impact }: any) {
  return (
    <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100">
      <div className="flex-1 pr-4">
        <h5 className="text-sm font-bold text-slate-900">{title}</h5>
        <p className="text-xs text-slate-500 mt-1">{description}</p>
      </div>
      <div className="text-right">
        <span className="text-sm font-bold text-green-600">{impact}</span>
      </div>
    </div>
  );
}

function GovernanceItem({ icon: Icon, title, description, status }: any) {
  return (
    <div className="flex gap-4">
      <div className="mt-1">
        <Icon className="w-5 h-5 text-slate-400" />
      </div>
      <div>
        <div className="flex items-center gap-2">
          <h4 className="text-sm font-bold text-slate-900">{title}</h4>
          <span className="text-[10px] font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded uppercase">{status}</span>
        </div>
        <p className="text-xs text-slate-500 mt-1 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
