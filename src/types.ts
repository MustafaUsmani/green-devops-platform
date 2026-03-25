export interface MetricData {
  totalRuntimeBefore: number;
  totalRuntimeAfter: number;
  carbonSavings: number;
  costSavings: number;
  pipelinesOptimized: number;
}

export interface AgentLog {
  id: number;
  timestamp: string;
  agent: string;
  action: string;
  status: 'SUCCESS' | 'SKIPPED' | 'FAILED';
}

export interface Project {
  id: number;
  name: string;
  status: 'success' | 'running' | 'failed';
  lastPipeline: string;
  lastOptimization: string;
  carbonSaved: string;
}

export interface InfraData {
  currentRegion: string;
  recommendedRegion: string;
  carbonIntensity: Record<string, number>;
  usage: {
    cpu: number;
    memory: number;
    idleResources: number;
  };
}

export interface ReportData {
  summary: string;
  totalCarbonSaved: string;
  efficiencyGain: string;
  topOptimizedProject: string;
  complianceStatus: string;
}
