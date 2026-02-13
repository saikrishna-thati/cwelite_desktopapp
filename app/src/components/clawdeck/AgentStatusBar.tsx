import { useState } from 'react';
import { 
  Activity, Heart, Cpu, MemoryStick, Database, Wifi, 
  ChevronUp, ChevronDown, CheckCircle2, AlertCircle, 
  XCircle, Clock, Zap, Terminal, BarChart3
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Progress } from '@/components/ui/progress';
import type { Agent, HeartbeatEvent, Workflow, SystemHealth } from '@/types';

interface AgentStatusBarProps {
  agents: Agent[];
  heartbeats: HeartbeatEvent[];
  workflows: Workflow[];
  systemHealth: SystemHealth;
  focusMode: boolean;
  onToggleFocusMode: () => void;
}

function formatTime(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hour12: true
  }).format(date);
}

function getStatusIcon(status: HeartbeatEvent['status']) {
  switch (status) {
    case 'healthy':
      return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
    case 'warning':
      return <AlertCircle className="w-4 h-4 text-amber-500" />;
    case 'critical':
      return <XCircle className="w-4 h-4 text-red-500" />;
  }
}

function getCheckStatusIcon(status: 'pass' | 'fail' | 'pending') {
  switch (status) {
    case 'pass':
      return <CheckCircle2 className="w-3 h-3 text-emerald-500" />;
    case 'fail':
      return <XCircle className="w-3 h-3 text-red-500" />;
    case 'pending':
      return <Clock className="w-3 h-3 text-amber-500" />;
  }
}

export function AgentStatusBar({ 
  agents, 
  heartbeats, 
  workflows, 
  systemHealth,
  focusMode,
  onToggleFocusMode
}: AgentStatusBarProps) {
  const [expanded, setExpanded] = useState(false);
  const [selectedTab, setSelectedTab] = useState<'heartbeats' | 'workflows' | 'system'>('heartbeats');

  const latestHeartbeats = heartbeats.slice(0, 10);
  const runningWorkflows = workflows.filter(w => w.status === 'running');
  
  const onlineAgents = agents.filter(a => a.status === 'online' || a.status === 'idle').length;
  const busyAgents = agents.filter(a => a.status === 'busy').length;

  const totalTokens = agents.reduce((sum, a) => sum + a.metrics.tokensUsed, 0);

  return (
    <div className="border-t border-border/50 bg-card/50">
      {/* Collapsed Bar */}
      <div className="flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-6">
          {/* Agent Summary */}
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {agents.map(agent => (
                <TooltipProvider key={agent.id}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div 
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white border-2 border-background ${
                          agent.status === 'online' ? '' :
                          agent.status === 'busy' ? 'opacity-80' :
                          'opacity-50'
                        }`}
                        style={{ backgroundColor: agent.color }}
                      >
                        {agent.avatar}
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{agent.name} - {agent.status}</p>
                      <p className="text-xs text-muted-foreground">{agent.metrics.tasksCompleted} tasks</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              ))}
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                {onlineAgents} online
              </span>
              {busyAgents > 0 && (
                <span className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                  {busyAgents} busy
                </span>
              )}
            </div>
          </div>

          <div className="w-px h-4 bg-border" />

          {/* Workflows */}
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Zap className="w-3.5 h-3.5" />
                  <span>{runningWorkflows.length} workflows</span>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p>Active Autonomous Workflows</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <div className="w-px h-4 bg-border" />

          {/* Tokens */}
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <BarChart3 className="w-3.5 h-3.5" />
                  <span>{(totalTokens / 1000000).toFixed(1)}M tokens</span>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p>Total Token Usage</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <div className="w-px h-4 bg-border" />

          {/* Last Heartbeat */}
          {heartbeats.length > 0 && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Heart className="w-3.5 h-3.5 text-rose-500 heartbeat-line" />
                    <span>{formatTime(heartbeats[0].timestamp)}</span>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Latest Heartbeat</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Focus Mode Toggle */}
          <Button 
            variant={focusMode ? 'default' : 'ghost'} 
            size="sm" 
            className="h-7 gap-1.5 text-xs"
            onClick={onToggleFocusMode}
          >
            <Terminal className="w-3.5 h-3.5" />
            {focusMode ? 'Focus On' : 'Focus'}
          </Button>

          <Button variant="ghost" size="sm" className="h-7 gap-1 text-xs" onClick={() => setExpanded(!expanded)}>
            <Activity className="w-3.5 h-3.5" />
            {expanded ? 'Collapse' : 'Details'}
            {expanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
          </Button>
        </div>
      </div>

      {/* Expanded Panel */}
      {expanded && (
        <div className="border-t border-border/50">
          {/* Tabs */}
          <div className="flex items-center gap-1 px-4 py-2 border-b border-border/50">
            <Button
              variant={selectedTab === 'heartbeats' ? 'secondary' : 'ghost'}
              size="sm"
              className="h-7 text-xs gap-1.5"
              onClick={() => setSelectedTab('heartbeats')}
            >
              <Heart className="w-3.5 h-3.5" />
              Heartbeats
              <Badge variant="secondary" className="ml-1 text-[10px] px-1 h-4">
                {heartbeats.length}
              </Badge>
            </Button>
            <Button
              variant={selectedTab === 'workflows' ? 'secondary' : 'ghost'}
              size="sm"
              className="h-7 text-xs gap-1.5"
              onClick={() => setSelectedTab('workflows')}
            >
              <Zap className="w-3.5 h-3.5" />
              Workflows
              <Badge variant="secondary" className="ml-1 text-[10px] px-1 h-4">
                {workflows.length}
              </Badge>
            </Button>
            <Button
              variant={selectedTab === 'system' ? 'secondary' : 'ghost'}
              size="sm"
              className="h-7 text-xs gap-1.5"
              onClick={() => setSelectedTab('system')}
            >
              <Cpu className="w-3.5 h-3.5" />
              System
            </Button>
          </div>

          {/* Content */}
          <ScrollArea className="h-48">
            {selectedTab === 'heartbeats' && (
              <div className="p-4 space-y-2">
                {latestHeartbeats.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Heart className="w-8 h-8 mx-auto mb-2 opacity-30" />
                    <p className="text-sm">No heartbeats recorded yet</p>
                  </div>
                ) : (
                  latestHeartbeats.map((hb, index) => {
                    const agent = agents.find(a => a.id === hb.agentId);
                    return (
                      <div 
                        key={`${hb.agentId}-${hb.timestamp.getTime()}`}
                        className="flex items-center gap-3 p-2 rounded-md bg-muted/30 text-sm slide-in"
                        style={{ animationDelay: `${index * 30}ms` }}
                      >
                        {getStatusIcon(hb.status)}
                        <div className="w-20 font-medium" style={{ color: agent?.color }}>{agent?.name}</div>
                        <div className="flex items-center gap-2 flex-1">
                          {hb.checks.map((check, i) => (
                            <div key={i} className="flex items-center gap-1 text-xs text-muted-foreground">
                              {getCheckStatusIcon(check.status)}
                              <span>{check.name}</span>
                            </div>
                          ))}
                        </div>
                        {hb.autonomousActions.length > 0 && (
                          <Badge variant="outline" className="text-xs">
                            {hb.autonomousActions.length} actions
                          </Badge>
                        )}
                        <div className="text-xs text-muted-foreground w-20 text-right">
                          {formatTime(hb.timestamp)}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {selectedTab === 'workflows' && (
              <div className="p-4 space-y-2">
                {workflows.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Zap className="w-8 h-8 mx-auto mb-2 opacity-30" />
                    <p className="text-sm">No workflows running</p>
                  </div>
                ) : (
                  workflows.map((wf, index) => (
                    <div 
                      key={wf.id}
                      className="flex items-center gap-3 p-3 rounded-md bg-muted/30 slide-in"
                      style={{ animationDelay: `${index * 30}ms` }}
                    >
                      <div className={`w-2 h-2 rounded-full ${
                        wf.status === 'running' ? 'bg-emerald-500 animate-pulse' :
                        wf.status === 'completed' ? 'bg-blue-500' :
                        wf.status === 'failed' ? 'bg-red-500' :
                        'bg-slate-500'
                      }`} />
                      <div className="w-32">
                        <div className="text-sm font-medium">{wf.name}</div>
                        <div className="text-xs text-muted-foreground">{wf.trigger}</div>
                      </div>
                      <div className="flex-1 text-sm text-muted-foreground truncate">
                        {wf.description}
                      </div>
                      <div className="flex items-center gap-1">
                        {wf.steps.slice(0, 4).map((step, i) => {
                          const agent = agents.find(a => a.id === step.agentId);
                          return (
                            <div 
                              key={i}
                              className={`w-5 h-5 rounded-full flex items-center justify-center text-[8px] ${
                                step.status === 'completed' ? 'text-white' :
                                step.status === 'running' ? 'text-white animate-pulse' :
                                'text-muted-foreground'
                              }`}
                              style={{ 
                                backgroundColor: step.status === 'completed' || step.status === 'running' 
                                  ? agent?.color 
                                  : 'hsl(var(--muted))' 
                              }}
                            >
                              {agent?.avatar}
                            </div>
                          );
                        })}
                      </div>
                      <Badge 
                        variant={wf.status === 'running' ? 'default' : 'secondary'}
                        className="text-xs capitalize w-20 justify-center"
                      >
                        {wf.status}
                      </Badge>
                    </div>
                  ))
                )}
              </div>
            )}

            {selectedTab === 'system' && (
              <div className="p-4 grid grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-muted/30">
                  <div className="flex items-center gap-2 mb-3">
                    <Cpu className="w-4 h-4 text-blue-500" />
                    <span className="text-sm font-medium">CPU Usage</span>
                  </div>
                  <div className="text-2xl font-bold">{systemHealth.cpu}%</div>
                  <Progress value={systemHealth.cpu} className="h-1.5 mt-2" />
                  <div className="text-xs text-muted-foreground mt-1">Across all gateways</div>
                </div>
                <div className="p-4 rounded-lg bg-muted/30">
                  <div className="flex items-center gap-2 mb-3">
                    <MemoryStick className="w-4 h-4 text-purple-500" />
                    <span className="text-sm font-medium">Memory</span>
                  </div>
                  <div className="text-2xl font-bold">{systemHealth.memory}%</div>
                  <Progress value={systemHealth.memory} className="h-1.5 mt-2" />
                  <div className="text-xs text-muted-foreground mt-1">Vector store + cache</div>
                </div>
                <div className="p-4 rounded-lg bg-muted/30">
                  <div className="flex items-center gap-2 mb-3">
                    <Database className="w-4 h-4 text-emerald-500" />
                    <span className="text-sm font-medium">Storage</span>
                  </div>
                  <div className="text-2xl font-bold">{systemHealth.storage}%</div>
                  <Progress value={systemHealth.storage} className="h-1.5 mt-2" />
                  <div className="text-xs text-muted-foreground mt-1">Chat history + logs</div>
                </div>
                <div className="p-4 rounded-lg bg-muted/30 col-span-3">
                  <div className="flex items-center gap-2 mb-3">
                    <Wifi className="w-4 h-4 text-amber-500" />
                    <span className="text-sm font-medium">Gateway Connections</span>
                  </div>
                  <div className="flex gap-4">
                    {agents.map(agent => (
                      <div key={agent.id} className="flex items-center gap-2 text-sm">
                        <div 
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: agent.status === 'online' || agent.status === 'idle' ? agent.color : '#666' }}
                        />
                        <span>{agent.gateway}</span>
                        <span className="text-xs text-muted-foreground">({agent.status})</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </ScrollArea>
        </div>
      )}
    </div>
  );
}
