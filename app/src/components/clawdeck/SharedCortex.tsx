import { useState } from 'react';
import { 
  Brain, Link2, Lightbulb, FileText, CheckSquare, Code, Megaphone, 
  Clock, ChevronDown, ChevronUp, Search, Share2, Zap,
  TrendingUp, Shield, ArrowRightLeft, Pin
} from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { SharedContext, Agent, AgentId, Workflow } from '@/types';

interface SharedCortexProps {
  contexts: SharedContext[];
  agents: Agent[];
  workflows: Workflow[];
  expanded: boolean;
  onToggle: () => void;
}

function getContextIcon(type: SharedContext['type']) {
  switch (type) {
    case 'memory':
      return <Brain className="w-4 h-4 text-blue-500" />;
    case 'task':
      return <CheckSquare className="w-4 h-4 text-amber-500" />;
    case 'file':
      return <FileText className="w-4 h-4 text-emerald-500" />;
    case 'insight':
      return <Lightbulb className="w-4 h-4 text-purple-500" />;
    case 'design':
      return <Shield className="w-4 h-4 text-violet-500" />;
    case 'code':
      return <Code className="w-4 h-4 text-cyan-500" />;
    case 'campaign':
      return <Megaphone className="w-4 h-4 text-pink-500" />;
    default:
      return <Link2 className="w-4 h-4" />;
  }
}

function getContextColor(type: SharedContext['type']) {
  switch (type) {
    case 'memory':
      return 'border-l-blue-500';
    case 'task':
      return 'border-l-amber-500';
    case 'file':
      return 'border-l-emerald-500';
    case 'insight':
      return 'border-l-purple-500';
    case 'design':
      return 'border-l-violet-500';
    case 'code':
      return 'border-l-cyan-500';
    case 'campaign':
      return 'border-l-pink-500';
    default:
      return 'border-l-muted';
  }
}

function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export function SharedCortex({ contexts, agents, workflows, expanded, onToggle }: SharedCortexProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<SharedContext['type'] | 'all'>('all');
  const [activeTab, setActiveTab] = useState('contexts');

  const filteredContexts = contexts.filter(ctx => {
    const matchesSearch = searchQuery === '' || 
      ctx.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ctx.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ctx.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesType = selectedType === 'all' || ctx.type === selectedType;
    return matchesSearch && matchesType;
  });

  const getAgentName = (agentId: AgentId) => agents.find(a => a.id === agentId)?.name || agentId;
  const getAgentColor = (agentId: AgentId) => agents.find(a => a.id === agentId)?.color || '#666';

  const activeWorkflows = workflows.filter(w => w.status === 'running');
  const completedWorkflows = workflows.filter(w => w.status === 'completed');

  const typeCounts = {
    all: contexts.length,
    memory: contexts.filter(c => c.type === 'memory').length,
    task: contexts.filter(c => c.type === 'task').length,
    insight: contexts.filter(c => c.type === 'insight').length,
    design: contexts.filter(c => c.type === 'design').length,
    code: contexts.filter(c => c.type === 'code').length,
    campaign: contexts.filter(c => c.type === 'campaign').length,
    file: contexts.filter(c => c.type === 'file').length,
  };

  return (
    <div className="h-full flex flex-col bg-card/30 border-l border-border/50">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border/50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center">
            <Brain className="w-4 h-4 text-purple-400" />
          </div>
          <div>
            <h3 className="font-bold text-sm">Shared Cortex</h3>
            <p className="text-xs text-muted-foreground">Cross-Agent Memory Fabric</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onToggle}>
          {expanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
        </Button>
      </div>

      {expanded && (
        <>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
            <TabsList className="w-full justify-start rounded-none border-b border-border/50 bg-transparent px-4 py-2 gap-1">
              <TabsTrigger value="contexts" className="text-xs gap-1.5 data-[state=active]:bg-muted">
                <Brain className="w-3.5 h-3.5" />
                Contexts
              </TabsTrigger>
              <TabsTrigger value="workflows" className="text-xs gap-1.5 data-[state=active]:bg-muted">
                <Zap className="w-3.5 h-3.5" />
                Workflows
              </TabsTrigger>
              <TabsTrigger value="activity" className="text-xs gap-1.5 data-[state=active]:bg-muted">
                <TrendingUp className="w-3.5 h-3.5" />
                Activity
              </TabsTrigger>
            </TabsList>

            {/* Contexts Tab */}
            <TabsContent value="contexts" className="flex-1 flex flex-col m-0 data-[state=inactive]:hidden">
              {/* Search & Filters */}
              <div className="px-4 py-3 space-y-3 border-b border-border/50">
                <div className="relative">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search shared context..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 h-8 text-sm bg-muted/50 border-0"
                  />
                </div>
                <div className="flex flex-wrap gap-1">
                  {(['all', 'memory', 'task', 'insight', 'design', 'code', 'campaign'] as const).map(type => (
                    <Button
                      key={type}
                      variant={selectedType === type ? 'secondary' : 'ghost'}
                      size="sm"
                      className="h-6 text-xs capitalize px-2"
                      onClick={() => setSelectedType(type)}
                    >
                      {type}
                      <Badge variant="secondary" className="ml-1.5 text-[10px] px-1 h-4">
                        {typeCounts[type]}
                      </Badge>
                    </Button>
                  ))}
                </div>
              </div>

              {/* Context List */}
              <ScrollArea className="flex-1">
                <div className="p-4 space-y-3">
                  {filteredContexts.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <Brain className="w-8 h-8 mx-auto mb-2 opacity-30" />
                      <p className="text-sm">No shared context found</p>
                      <p className="text-xs opacity-60">Contexts appear when agents collaborate</p>
                    </div>
                  ) : (
                    filteredContexts.map((context, index) => (
                      <div
                        key={context.id}
                        className={`group relative p-3 rounded-lg border border-border/50 bg-card/50 hover:bg-card/80 transition-all cursor-pointer slide-in border-l-2 ${getContextColor(context.type)}`}
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        {/* Header */}
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2">
                            {getContextIcon(context.type)}
                            <span className="font-medium text-sm line-clamp-1">{context.title}</span>
                          </div>
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Badge 
                                  variant="secondary" 
                                  className="text-[10px] px-1.5 h-5 shrink-0"
                                >
                                  {(context.relevance * 100).toFixed(0)}%
                                </Badge>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Relevance Score</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </div>

                        {/* Content */}
                        <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                          {context.content}
                        </p>

                        {/* Tags */}
                        {context.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1 mb-2">
                            {context.tags.map((tag, i) => (
                              <Badge key={i} variant="outline" className="text-[10px] px-1.5 h-4">
                                #{tag}
                              </Badge>
                            ))}
                          </div>
                        )}

                        {/* Footer */}
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1">
                              <span 
                                className="w-2 h-2 rounded-full"
                                style={{ backgroundColor: getAgentColor(context.sourceAgent) }}
                              />
                              <span className="text-muted-foreground">{getAgentName(context.sourceAgent)}</span>
                            </div>
                            <ArrowRightLeft className="w-3 h-3 text-muted-foreground" />
                            <div className="flex -space-x-1">
                              {context.targetAgents.slice(0, 2).map(targetId => (
                                <div 
                                  key={targetId}
                                  className="w-4 h-4 rounded-full flex items-center justify-center text-[8px] border border-background"
                                  style={{ backgroundColor: getAgentColor(targetId) }}
                                >
                                  {getAgentName(targetId).charAt(0)}
                                </div>
                              ))}
                              {context.targetAgents.length > 2 && (
                                <div className="w-4 h-4 rounded-full bg-muted flex items-center justify-center text-[8px] border border-background">
                                  +{context.targetAgents.length - 2}
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-1 text-muted-foreground/60">
                            <Clock className="w-3 h-3" />
                            {formatRelativeTime(context.timestamp)}
                          </div>
                        </div>

                        {/* Hover Actions */}
                        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-6 w-6 bg-background/80">
                                  <Pin className="w-3 h-3" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Pin Context</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-6 w-6 bg-background/80">
                                  <Share2 className="w-3 h-3" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Share to Chat</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </ScrollArea>
            </TabsContent>

            {/* Workflows Tab */}
            <TabsContent value="workflows" className="flex-1 flex flex-col m-0 data-[state=inactive]:hidden">
              <ScrollArea className="flex-1">
                <div className="p-4 space-y-4">
                  {/* Active Workflows */}
                  <div>
                    <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                      <Zap className="w-4 h-4 text-amber-500" />
                      Active ({activeWorkflows.length})
                    </h4>
                    <div className="space-y-2">
                      {activeWorkflows.map(wf => (
                        <div key={wf.id} className="p-3 rounded-lg border border-amber-500/30 bg-amber-500/5">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-sm">{wf.name}</span>
                            <Badge variant="default" className="text-xs h-5 bg-amber-500">
                              Running
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground mb-2">{wf.description}</p>
                          <div className="flex items-center gap-1">
                            {wf.steps.map((step, i) => (
                              <div key={step.id} className="flex items-center">
                                <div 
                                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] ${
                                    step.status === 'completed' ? 'bg-emerald-500 text-white' :
                                    step.status === 'running' ? 'bg-amber-500 text-white animate-pulse' :
                                    'bg-muted text-muted-foreground'
                                  }`}
                                  style={step.status === 'completed' || step.status === 'running' ? {
                                    backgroundColor: getAgentColor(step.agentId)
                                  } : {}}
                                >
                                  {getAgentName(step.agentId).charAt(0)}
                                </div>
                                {i < wf.steps.length - 1 && (
                                  <div className="w-4 h-px bg-border mx-0.5" />
                                )}
                              </div>
                            ))}
                          </div>
                          <div className="mt-2 text-xs text-muted-foreground">
                            {wf.steps.filter(s => s.status === 'completed').length} of {wf.steps.length} steps complete
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Completed Workflows */}
                  <div>
                    <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                      <CheckSquare className="w-4 h-4 text-emerald-500" />
                      Completed ({completedWorkflows.length})
                    </h4>
                    <div className="space-y-2">
                      {completedWorkflows.map(wf => (
                        <div key={wf.id} className="p-3 rounded-lg border border-border/50 bg-muted/30">
                          <div className="flex items-center justify-between">
                            <span className="text-sm">{wf.name}</span>
                            <Badge variant="outline" className="text-xs h-5">
                              Done
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollArea>
            </TabsContent>

            {/* Activity Tab */}
            <TabsContent value="activity" className="flex-1 flex flex-col m-0 data-[state=inactive]:hidden">
              <ScrollArea className="flex-1">
                <div className="p-4 space-y-3">
                  <div className="text-center py-8 text-muted-foreground">
                    <TrendingUp className="w-8 h-8 mx-auto mb-2 opacity-30" />
                    <p className="text-sm">Cross-Agent Activity</p>
                    <p className="text-xs opacity-60">Recent handoffs and collaborations</p>
                  </div>
                </div>
              </ScrollArea>
            </TabsContent>
          </Tabs>

          {/* Stats Footer */}
          <div className="px-4 py-3 border-t border-border/50">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{contexts.length} contexts shared</span>
              <span className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Synced
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
