import { useState, useRef, useEffect } from 'react';
import { 
  Send, Paperclip, Bot, User, MoreVertical, Wifi, WifiOff, Clock, 
  Sparkles, TrendingUp, Code, Shield, Calendar, Zap, BarChart3,
  GitBranch, TestTube, Server, FileText, CheckCircle2,
  AlertCircle, Activity, Cpu, MemoryStick, Database
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Progress } from '@/components/ui/progress';
import type { Agent, ChatSession, TrendData, CodeMetrics, SystemHealth, CalendarEvent, Workflow } from '@/types';

interface AgentPanelProps {
  agent: Agent;
  session: ChatSession;
  trends?: TrendData[];
  codeMetrics?: CodeMetrics;
  systemHealth?: SystemHealth;
  onSendMessage: (content: string) => void;
  isActive: boolean;
  onActivate: () => void;
  focusMode: boolean;
}

function formatTime(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: 'numeric',
    hour12: true
  }).format(date);
}

function MessageContent({ content }: { content: string }) {
  const renderContent = (text: string) => {
    text = text.replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre class="code-block bg-muted p-3 rounded-lg overflow-x-auto my-2 text-xs"><code>$2</code></pre>');
    text = text.replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded text-xs bg-muted font-mono">$1</code>');
    text = text.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold">$1</strong>');
    text = text.replace(/\*([^*]+)\*/g, '<em class="italic">$1</em>');
    text = text.replace(/•/g, '&bull;');
    text = text.replace(/\n/g, '<br>');
    return text;
  };

  return (
    <div 
      className="markdown-content text-sm leading-relaxed"
      dangerouslySetInnerHTML={{ __html: renderContent(content) }}
    />
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// VIRAL PANEL - Growth & Social Media
// ═══════════════════════════════════════════════════════════════════════════════

function ViralPanel({ trends }: { trends?: TrendData[] }) {
  return (
    <div className="p-4 space-y-4">
      <div className="grid grid-cols-3 gap-2">
        <div className="p-3 rounded-lg bg-pink-500/10 border border-pink-500/20">
          <div className="text-xs text-muted-foreground mb-1">Impressions</div>
          <div className="text-xl font-bold text-pink-500">45.2K</div>
          <div className="text-xs text-emerald-500 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +23%
          </div>
        </div>
        <div className="p-3 rounded-lg bg-pink-500/10 border border-pink-500/20">
          <div className="text-xs text-muted-foreground mb-1">Engagement</div>
          <div className="text-xl font-bold text-pink-500">8.4%</div>
          <div className="text-xs text-emerald-500 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +5%
          </div>
        </div>
        <div className="p-3 rounded-lg bg-pink-500/10 border border-pink-500/20">
          <div className="text-xs text-muted-foreground mb-1">Followers</div>
          <div className="text-xl font-bold text-pink-500">12.8K</div>
          <div className="text-xs text-emerald-500 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +156
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-pink-500" />
          Trending Now
        </h4>
        <div className="space-y-2">
          {trends?.slice(0, 4).map((trend, i) => (
            <div key={i} className="flex items-center justify-between p-2 rounded-md bg-muted/50">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-muted-foreground">{trend.platform}</span>
                <span className="text-sm">{trend.hashtag}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground">{(trend.volume / 1000).toFixed(1)}K</span>
                <Badge variant={trend.growth > 100 ? 'default' : 'secondary'} className="text-xs h-5">
                  +{trend.growth}%
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-pink-500" />
          Content Calendar
        </h4>
        <div className="space-y-2">
          {[
            { time: '9:00 AM', content: 'Educational thread', status: 'scheduled' },
            { time: '2:00 PM', content: 'Behind-the-scenes', status: 'draft' },
            { time: '6:00 PM', content: 'Engagement poll', status: 'pending' }
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 p-2 rounded-md bg-muted/50">
              <span className="text-xs text-muted-foreground w-16">{item.time}</span>
              <span className="text-sm flex-1">{item.content}</span>
              <Badge variant={item.status === 'scheduled' ? 'default' : 'outline'} className="text-xs h-5">
                {item.status}
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// FORGE PANEL - Development & Code
// ═══════════════════════════════════════════════════════════════════════════════

function ForgePanel({ metrics }: { metrics?: CodeMetrics }) {
  return (
    <div className="p-4 space-y-4">
      <div className="grid grid-cols-4 gap-2">
        <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-center">
          <div className="text-lg font-bold text-cyan-500">{metrics?.commits || 0}</div>
          <div className="text-[10px] text-muted-foreground">Commits</div>
        </div>
        <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-center">
          <div className="text-lg font-bold text-cyan-500">{metrics?.prsOpen || 0}</div>
          <div className="text-[10px] text-muted-foreground">PRs Open</div>
        </div>
        <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-center">
          <div className="text-lg font-bold text-cyan-500">{metrics?.testsPassing || 0}</div>
          <div className="text-[10px] text-muted-foreground">Tests</div>
        </div>
        <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-center">
          <div className="text-lg font-bold text-cyan-500">{metrics?.coverage || 0}%</div>
          <div className="text-[10px] text-muted-foreground">Coverage</div>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
          <GitBranch className="w-4 h-4 text-cyan-500" />
          Recent Commits
        </h4>
        <div className="space-y-2">
          {[
            { msg: 'feat: add OAuth2 middleware', hash: 'a3f2d1', time: '2h ago' },
            { msg: 'fix: resolve race condition', hash: 'b8e4c2', time: '4h ago' },
            { msg: 'test: add auth integration tests', hash: 'c7d5e3', time: '6h ago' }
          ].map((commit, i) => (
            <div key={i} className="flex items-center gap-3 p-2 rounded-md bg-muted/50 text-xs">
              <code className="text-cyan-500 font-mono">{commit.hash}</code>
              <span className="flex-1 truncate">{commit.msg}</span>
              <span className="text-muted-foreground">{commit.time}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
          <TestTube className="w-4 h-4 text-cyan-500" />
          Test Status
        </h4>
        <div className="p-3 rounded-lg bg-muted/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm">Passing</span>
            <span className="text-sm font-medium">{metrics?.testsPassing}/{metrics?.testsTotal}</span>
          </div>
          <Progress value={((metrics?.testsPassing || 0) / (metrics?.testsTotal || 1)) * 100} className="h-2" />
          <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-500" />
              Unit: 423
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-500" />
              Integration: 289
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-500" />
              E2E: 135
            </span>
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
          <Server className="w-4 h-4 text-cyan-500" />
          Deployments
        </h4>
        <div className="flex items-center gap-2">
          <Badge variant="default" className="bg-emerald-500">Production: v2.4.1</Badge>
          <Badge variant="secondary">Staging: v2.5.0-rc</Badge>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// BLUEPRINT PANEL - Architecture & Design
// ═══════════════════════════════════════════════════════════════════════════════

function BlueprintPanel() {
  return (
    <div className="p-4 space-y-4">
      <div className="grid grid-cols-2 gap-2">
        <div className="p-3 rounded-lg bg-violet-500/10 border border-violet-500/20">
          <div className="text-xs text-muted-foreground mb-1">System Health</div>
          <div className="text-lg font-bold text-violet-500 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            Optimal
          </div>
        </div>
        <div className="p-3 rounded-lg bg-violet-500/10 border border-violet-500/20">
          <div className="text-xs text-muted-foreground mb-1">Security Score</div>
          <div className="text-lg font-bold text-violet-500">94/100</div>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
          <FileText className="w-4 h-4 text-violet-500" />
          Active RFCs
        </h4>
        <div className="space-y-2">
          {[
            { title: 'Database Sharding Strategy', status: 'review', id: 'RFC-042' },
            { title: 'API v2.1 Specification', status: 'approved', id: 'RFC-041' },
            { title: 'Edge Computing Migration', status: 'draft', id: 'RFC-043' }
          ].map((rfc, i) => (
            <div key={i} className="flex items-center gap-3 p-2 rounded-md bg-muted/50">
              <code className="text-xs text-violet-500 font-mono">{rfc.id}</code>
              <span className="text-sm flex-1">{rfc.title}</span>
              <Badge variant={rfc.status === 'approved' ? 'default' : 'outline'} className="text-xs h-5">
                {rfc.status}
              </Badge>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
          <Shield className="w-4 h-4 text-violet-500" />
          Security Audit
        </h4>
        <div className="p-3 rounded-lg bg-muted/50 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              Critical Issues
            </span>
            <span className="font-medium text-emerald-500">0</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-500" />
              High Severity
            </span>
            <span className="font-medium text-amber-500">1</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              Dependencies Scanned
            </span>
            <span className="font-medium">147</span>
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
          <Activity className="w-4 h-4 text-violet-500" />
          Performance Metrics
        </h4>
        <div className="grid grid-cols-3 gap-2">
          <div className="p-2 rounded-md bg-muted/50 text-center">
            <div className="text-lg font-bold">45ms</div>
            <div className="text-[10px] text-muted-foreground">P50 Latency</div>
          </div>
          <div className="p-2 rounded-md bg-muted/50 text-center">
            <div className="text-lg font-bold">120ms</div>
            <div className="text-[10px] text-muted-foreground">P99 Latency</div>
          </div>
          <div className="p-2 rounded-md bg-muted/50 text-center">
            <div className="text-lg font-bold">99.9%</div>
            <div className="text-[10px] text-muted-foreground">Uptime</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// CONCIERGE PANEL - Coordinator Dashboard
// ═══════════════════════════════════════════════════════════════════════════════

function ConciergePanel({ 
  agents, 
  agentWorkflows, 
  agentCalendar, 
  systemHealth 
}: { 
  agents: Agent[]; 
  agentWorkflows: Workflow[]; 
  agentCalendar: CalendarEvent[];
  systemHealth?: SystemHealth;
}) {
  const onlineCount = agents.filter(a => a.status === 'online' || a.status === 'idle').length;
  const runningWorkflows = agentWorkflows.filter(w => w.status === 'running').length;

  return (
    <div className="p-4 space-y-4">
      <div className="grid grid-cols-4 gap-2">
        <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-center">
          <div className="text-lg font-bold text-emerald-500">{onlineCount}</div>
          <div className="text-[10px] text-muted-foreground">Agents Online</div>
        </div>
        <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-center">
          <div className="text-lg font-bold text-emerald-500">{runningWorkflows}</div>
          <div className="text-[10px] text-muted-foreground">Workflows</div>
        </div>
        <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-center">
          <div className="text-lg font-bold text-emerald-500">{systemHealth?.cpu || 0}%</div>
          <div className="text-[10px] text-muted-foreground">CPU</div>
        </div>
        <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-center">
          <div className="text-lg font-bold text-emerald-500">{systemHealth?.memory || 0}%</div>
          <div className="text-[10px] text-muted-foreground">Memory</div>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
          <Zap className="w-4 h-4 text-emerald-500" />
          Agent Status
        </h4>
        <div className="space-y-2">
          {agents.map(agent => (
            <div key={agent.id} className="flex items-center gap-3 p-2 rounded-md bg-muted/50">
              <div className={`w-2 h-2 rounded-full ${
                agent.status === 'online' ? 'bg-emerald-500' :
                agent.status === 'busy' ? 'bg-amber-500 animate-pulse' :
                agent.status === 'idle' ? 'bg-blue-500' :
                'bg-slate-500'
              }`} />
              <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                style={{ backgroundColor: agent.color, color: 'white' }}>
                {agent.avatar}
              </span>
              <span className="text-sm flex-1">{agent.name}</span>
              <Badge variant="outline" className="text-xs h-5 capitalize">
                {agent.status}
              </Badge>
              <span className="text-xs text-muted-foreground">{agent.metrics.tasksCompleted}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-emerald-500" />
          Today's Schedule
        </h4>
        <div className="space-y-2">
          {agentCalendar.slice(0, 3).map((event, i) => (
            <div key={i} className="flex items-center gap-3 p-2 rounded-md bg-muted/50">
              <span className="text-xs text-muted-foreground w-12">
                {new Date(event.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
              <span className="text-sm flex-1 truncate">{event.title}</span>
              <Badge variant={event.type === 'autonomous' ? 'secondary' : 'outline'} className="text-xs h-5">
                {event.type}
              </Badge>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-emerald-500" />
          System Resources
        </h4>
        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="flex items-center gap-1"><Cpu className="w-3 h-3" /> CPU</span>
              <span>{systemHealth?.cpu}%</span>
            </div>
            <Progress value={systemHealth?.cpu} className="h-1.5" />
          </div>
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="flex items-center gap-1"><MemoryStick className="w-3 h-3" /> Memory</span>
              <span>{systemHealth?.memory}%</span>
            </div>
            <Progress value={systemHealth?.memory} className="h-1.5" />
          </div>
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="flex items-center gap-1"><Database className="w-3 h-3" /> Storage</span>
              <span>{systemHealth?.storage}%</span>
            </div>
            <Progress value={systemHealth?.storage} className="h-1.5" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN AGENT PANEL COMPONENT
// ═══════════════════════════════════════════════════════════════════════════════

export function AgentPanel({ 
  agent, 
  session, 
  trends, 
  codeMetrics, 
  systemHealth,
  onSendMessage, 
  isActive, 
  onActivate,
  focusMode
}: AgentPanelProps) {
  const [inputValue, setInputValue] = useState('');
  const [activeTab, setActiveTab] = useState('chat');
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [session.messages, session.isTyping]);

  useEffect(() => {
    if (isActive && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isActive]);

  const handleSend = () => {
    if (inputValue.trim()) {
      onSendMessage(inputValue.trim());
      setInputValue('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const getStatusIcon = () => {
    switch (session.connectionStatus) {
      case 'connected':
        return <Wifi className="w-3.5 h-3.5 text-emerald-500" />;
      case 'connecting':
        return <Clock className="w-3.5 h-3.5 text-amber-500 animate-pulse" />;
      default:
        return <WifiOff className="w-3.5 h-3.5 text-red-500" />;
    }
  };

  const getStatusColor = () => {
    switch (agent.status) {
      case 'online':
        return 'bg-emerald-500';
      case 'busy':
        return 'bg-amber-500';
      case 'idle':
        return 'bg-blue-500';
      case 'offline':
        return 'bg-slate-500';
      case 'error':
        return 'bg-red-500';
      default:
        return 'bg-slate-500';
    }
  };

  const getAgentIcon = () => {
    switch (agent.id) {
      case 'viral':
        return <TrendingUp className="w-4 h-4" />;
      case 'forge':
        return <Code className="w-4 h-4" />;
      case 'blueprint':
        return <Shield className="w-4 h-4" />;
      case 'concierge':
        return <Calendar className="w-4 h-4" />;
      default:
        return <Bot className="w-4 h-4" />;
    }
  };

  const renderSpecializedPanel = () => {
    switch (agent.id) {
      case 'viral':
        return <ViralPanel trends={trends} />;
      case 'forge':
        return <ForgePanel metrics={codeMetrics} />;
      case 'blueprint':
        return <BlueprintPanel />;
      case 'concierge':
        return <ConciergePanel agents={[]} agentWorkflows={[]} agentCalendar={[]} systemHealth={systemHealth} />;
      default:
        return null;
    }
  };

  return (
    <div 
      className={`h-full flex flex-col border-r border-border/50 transition-all duration-200 ${
        isActive ? 'bg-card/60' : 'bg-card/20'
      }`}
      onClick={onActivate}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border/50"
        style={{ background: isActive ? `linear-gradient(135deg, ${agent.color}15, transparent)` : undefined }}>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar className="w-9 h-9 border-2" style={{ borderColor: isActive ? agent.color : 'transparent' }}>
              <AvatarFallback 
                className="text-sm font-bold text-white"
                style={{ background: `linear-gradient(135deg, ${agent.color}, ${agent.color}99)` }}
              >
                {agent.avatar}
              </AvatarFallback>
            </Avatar>
            <span className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-background ${getStatusColor()}`} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm">{agent.name}</span>
              <span className="text-lg">{agent.emoji}</span>
              {agent.status === 'busy' && (
                <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
              )}
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span>{agent.role}</span>
              <span className="text-border">|</span>
              <span className="font-mono opacity-60">{agent.gateway}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-muted/50">
                  {getStatusIcon()}
                  <span className="text-xs capitalize">{session.connectionStatus}</span>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p>Gateway: {agent.gateway}</p>
                <p>Heartbeat: every {agent.heartbeatInterval / 60}m</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MoreVertical className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        <TabsList className="w-full justify-start rounded-none border-b border-border/50 bg-transparent px-4 py-2 gap-1">
          <TabsTrigger value="chat" className="text-xs gap-1.5 data-[state=active]:bg-muted">
            <Bot className="w-3.5 h-3.5" />
            Chat
          </TabsTrigger>
          <TabsTrigger value="specialized" className="text-xs gap-1.5 data-[state=active]:bg-muted">
            {getAgentIcon()}
            {agent.id === 'concierge' ? 'Dashboard' : agent.id === 'viral' ? 'Analytics' : agent.id === 'forge' ? 'Dev' : 'Design'}
          </TabsTrigger>
        </TabsList>

        {/* Chat Tab */}
        <TabsContent value="chat" className="flex-1 flex flex-col m-0 data-[state=inactive]:hidden">
          <ScrollArea className="flex-1 px-4" ref={scrollRef}>
            <div className="py-4 space-y-4">
              {session.messages.map((message, index) => (
                <div 
                  key={message.id}
                  className={`flex gap-3 slide-in ${message.type === 'user' ? 'flex-row-reverse' : ''}`}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <Avatar className={`w-7 h-7 shrink-0 ${
                    message.type === 'user' ? 'bg-primary' : 
                    message.type === 'delegation' ? 'bg-amber-500' :
                    message.type === 'context' ? 'bg-purple-500' :
                    ''
                  }`} style={message.type === 'agent' ? { backgroundColor: agent.color } : {}}>
                    <AvatarFallback className="text-xs">
                      {message.type === 'user' ? <User className="w-3.5 h-3.5" /> : 
                       message.type === 'agent' ? agent.avatar :
                       message.type === 'delegation' ? '📋' :
                       message.type === 'context' ? '🔗' :
                       <Bot className="w-3.5 h-3.5" />}
                    </AvatarFallback>
                  </Avatar>
                  <div className={`flex flex-col max-w-[80%] ${message.type === 'user' ? 'items-end' : 'items-start'}`}>
                    <div className={`px-3.5 py-2.5 rounded-2xl text-sm ${
                      message.type === 'user' 
                        ? 'bg-primary text-primary-foreground rounded-br-md' 
                        : message.type === 'delegation'
                        ? 'bg-amber-500/10 border border-amber-500/30 rounded-bl-md'
                        : message.type === 'context'
                        ? 'bg-purple-500/10 border border-purple-500/30 rounded-bl-md'
                        : 'bg-muted rounded-bl-md'
                    }`}>
                      <MessageContent content={message.content} />
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-muted-foreground">{formatTime(message.timestamp)}</span>
                      {message.metadata?.executionTime && (
                        <span className="text-xs text-muted-foreground/60">({message.metadata.executionTime}ms)</span>
                      )}
                      {message.metadata?.sourceAgent && (
                        <Badge variant="outline" className="text-xs px-1.5 py-0 h-4">
                          From {message.metadata.sourceAgent}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              
              {session.isTyping && (
                <div className="flex gap-3 slide-in">
                  <Avatar className="w-7 h-7 shrink-0" style={{ backgroundColor: agent.color }}>
                    <AvatarFallback className="text-xs">{agent.avatar}</AvatarFallback>
                  </Avatar>
                  <div className="flex items-center gap-1 px-3.5 py-3 bg-muted rounded-2xl rounded-bl-md">
                    <span className="w-2 h-2 rounded-full bg-muted-foreground/50 typing-dot" />
                    <span className="w-2 h-2 rounded-full bg-muted-foreground/50 typing-dot" />
                    <span className="w-2 h-2 rounded-full bg-muted-foreground/50 typing-dot" />
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Input */}
          <div className="p-4 border-t border-border/50">
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="h-9 w-9 shrink-0 text-muted-foreground hover:text-foreground">
                <Paperclip className="w-4 h-4" />
              </Button>
              <div className="flex-1 relative">
                <Input
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={focusMode ? 'Focus mode enabled...' : `Message ${agent.name}...`}
                  className="pr-10 bg-muted/50 border-0 focus-visible:ring-1"
                  disabled={session.connectionStatus !== 'connected' || focusMode}
                />
                {inputValue.startsWith('/delegate') && (
                  <Badge className="absolute right-2 top-1/2 -translate-y-1/2 text-xs bg-amber-500/20 text-amber-500 border-amber-500/30">
                    Handoff
                  </Badge>
                )}
              </div>
              <Button 
                size="icon" 
                className="h-9 w-9 shrink-0"
                onClick={handleSend}
                disabled={!inputValue.trim() || session.connectionStatus !== 'connected' || focusMode}
                style={{ backgroundColor: agent.color }}
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  {agent.skills.length} skills
                </span>
                <span>v{agent.version}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="opacity-50">Enter to send</span>
                <span className="text-border">|</span>
                <span className="opacity-50">/delegate to route</span>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Specialized Tab */}
        <TabsContent value="specialized" className="flex-1 m-0 data-[state=inactive]:hidden overflow-hidden">
          <ScrollArea className="h-full">
            {renderSpecializedPanel()}
          </ScrollArea>
        </TabsContent>
      </Tabs>
    </div>
  );
}
