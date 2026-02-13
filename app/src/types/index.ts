export type AgentId = 'viral' | 'forge' | 'blueprint' | 'concierge';

export type AgentStatus = 'online' | 'offline' | 'busy' | 'idle' | 'error';

export type AgentArchetype = 'growth' | 'builder' | 'designer' | 'coordinator';

export interface Agent {
  id: AgentId;
  name: string;
  archetype: AgentArchetype;
  role: string;
  tagline: string;
  gateway: string;
  status: AgentStatus;
  avatar: string;
  emoji: string;
  color: string;
  gradient: string;
  personality: string;
  voice: string;
  skills: Skill[];
  memoryFiles: string[];
  heartbeatInterval: number; // seconds
  lastHeartbeat: Date;
  version: string;
  autonomousTasks: string[];
  metrics: AgentMetrics;
}

export interface AgentMetrics {
  tasksCompleted: number;
  tokensUsed: number;
  uptime: number; // percentage
  avgResponseTime: number; // ms
}

export interface Skill {
  id: string;
  name: string;
  description: string;
  category: string;
  installed: boolean;
  mastery: number; // 0-100
  lastUsed?: Date;
}

export interface Message {
  id: string;
  agentId: AgentId;
  content: string;
  timestamp: Date;
  type: 'user' | 'agent' | 'system' | 'delegation' | 'context' | 'heartbeat' | 'workflow';
  metadata?: {
    sourceAgent?: AgentId;
    targetAgent?: AgentId;
    contextRef?: string;
    skillInvoked?: string;
    executionTime?: number;
    workflowId?: string;
    autonomyLevel?: 'full' | 'semi' | 'manual';
  };
}

export interface ChatSession {
  agentId: AgentId;
  messages: Message[];
  isTyping: boolean;
  connectionStatus: 'connected' | 'disconnected' | 'connecting';
  unreadCount: number;
  lastActivity: Date;
}

export interface SharedContext {
  id: string;
  title: string;
  content: string;
  sourceAgent: AgentId;
  targetAgents: AgentId[];
  timestamp: Date;
  relevance: number;
  type: 'memory' | 'task' | 'file' | 'insight' | 'design' | 'code' | 'campaign';
  projectId?: string;
  tags: string[];
}

export interface HeartbeatEvent {
  agentId: AgentId;
  timestamp: Date;
  status: 'healthy' | 'warning' | 'critical';
  nextBeat: Date;
  checks: HealthCheck[];
  autonomousActions: AutonomousAction[];
  discoveries: string[];
}

export interface HealthCheck {
  name: string;
  status: 'pass' | 'fail' | 'pending';
  message?: string;
  duration: number; // ms
}

export interface AutonomousAction {
  type: string;
  description: string;
  result: 'success' | 'partial' | 'failed';
  timestamp: Date;
}

export interface Workflow {
  id: string;
  name: string;
  description: string;
  trigger: 'manual' | 'scheduled' | 'autonomous';
  status: 'draft' | 'running' | 'completed' | 'failed' | 'paused';
  steps: WorkflowStep[];
  createdAt: Date;
  startedAt?: Date;
  completedAt?: Date;
  initiatedBy: AgentId | 'user';
}

export interface WorkflowStep {
  id: string;
  agentId: AgentId;
  skill?: string;
  instruction: string;
  input?: string;
  output?: string;
  status: 'pending' | 'running' | 'completed' | 'failed' | 'blocked';
  startedAt?: Date;
  completedAt?: Date;
  dependencies: string[]; // step IDs
}

export interface SubAgent {
  id: string;
  parentAgentId: AgentId;
  name: string;
  task: string;
  status: 'running' | 'completed' | 'failed' | 'killed';
  startTime: Date;
  progress: number;
  output?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'planning' | 'active' | 'completed' | 'archived';
  contexts: SharedContext[];
  workflows: Workflow[];
  agents: AgentId[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  startTime: Date;
  endTime: Date;
  agentId?: AgentId;
  type: 'meeting' | 'deadline' | 'reminder' | 'autonomous';
  status: 'confirmed' | 'tentative' | 'cancelled';
}

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'urgent';
  title: string;
  message: string;
  timestamp: Date;
  agentId?: AgentId;
  workflowId?: string;
  action?: {
    label: string;
    handler: () => void;
  };
  read: boolean;
}

export interface AgentBriefing {
  date: Date;
  summary: string;
  highlights: {
    agentId: AgentId;
    achievement: string;
    metric?: string;
  }[];
  upcoming: {
    agentId: AgentId;
    task: string;
    eta: string;
  }[];
  alerts: {
    severity: 'low' | 'medium' | 'high';
    message: string;
    agentId?: AgentId;
  }[];
}

export interface TrendData {
  platform: string;
  hashtag: string;
  volume: number;
  growth: number; // percentage
  sentiment: 'positive' | 'neutral' | 'negative';
}

export interface CodeMetrics {
  commits: number;
  prsOpen: number;
  prsMerged: number;
  testsPassing: number;
  testsTotal: number;
  coverage: number;
  deployments: number;
}

export interface SystemHealth {
  cpu: number;
  memory: number;
  storage: number;
  networkLatency: number;
  activeConnections: number;
}
