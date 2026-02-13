import { useState, useCallback } from 'react';
import { 
  AgentPanel, 
  SharedCortex, 
  AgentStatusBar, 
  TaskOrchestrationBar 
} from '@/components/clawdeck';
import { useClawDeckElite } from '@/hooks/useClawDeckElite';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Settings, 
  Bell, 
  Shield, 
  Cpu, 
  Moon,
  Sun,
  Github,
  BookOpen,
  Terminal,
  Send,
  Zap,
  Users
} from 'lucide-react';
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger,
  SheetDescription
} from '@/components/ui/sheet';

import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Progress } from '@/components/ui/progress';
import type { AgentId } from '@/types';
import './App.css';

function App() {
  const {
    // Data
    agents,
    sessions,
    sharedContexts,
    workflows,
    trends,
    codeMetrics,
    systemHealth,
    heartbeats,
    notifications,
    briefing,
    
    // UI State
    activePanel,
    cortexExpanded,
    focusMode,
    broadcastMode,
    
    // Actions
    setActivePanel,
    setCortexExpanded,
    setFocusMode,
    setBroadcastMode,
    sendMessage,
    broadcastMessage,
    delegateTask,
    runWorkflow,
    pauseWorkflow,
    clearNotifications,
    markNotificationRead
  } = useClawDeckElite();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const handleSendMessage = useCallback((agentId: AgentId, content: string) => {
    // Check for delegation command
    if (content.startsWith('/delegate')) {
      const parts = content.slice(9).trim().split(' ');
      const targetAgentName = parts[0]?.toLowerCase();
      const task = parts.slice(1).join(' ');
      
      const targetAgentId = agents.find(a => 
        a.id === targetAgentName || a.name.toLowerCase() === targetAgentName
      )?.id;
      
      if (targetAgentId && task) {
        delegateTask(agentId, targetAgentId, task);
        return;
      }
    }
    
    sendMessage(agentId, content);
  }, [agents, sendMessage, delegateTask]);

  const handleBroadcast = useCallback((message: string) => {
    broadcastMessage(message);
  }, [broadcastMessage]);

  const getAgentById = (id: AgentId) => agents.find(a => a.id === id);

  const unreadNotifications = notifications.filter(n => !n.read).length;

  return (
    <div className="h-screen w-screen flex flex-col bg-background text-foreground overflow-hidden">
      {/* Title Bar */}
      <header className="h-14 flex items-center justify-between px-4 border-b border-border/50 bg-card/50 mica-bg">
        <div className="flex items-center gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
              <Cpu className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight">ClawDeck</span>
              <span className="text-xs text-muted-foreground ml-1">Elite</span>
            </div>
            <Badge variant="secondary" className="text-[10px] h-5 ml-2">v2.0.0</Badge>
          </div>
          
          <Separator orientation="vertical" className="h-5" />
          
          {/* Agent Tabs */}
          <div className="flex items-center gap-1">
            {agents.map(agent => (
              <Button
                key={agent.id}
                variant={activePanel === agent.id ? 'secondary' : 'ghost'}
                size="sm"
                className="h-8 gap-1.5 text-xs relative"
                onClick={() => setActivePanel(agent.id)}
                style={activePanel === agent.id ? { 
                  backgroundColor: `${agent.color}20`,
                  borderColor: agent.color,
                  borderWidth: '1px'
                } : {}}
              >
                <span 
                  className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                  style={{ backgroundColor: agent.color }}
                >
                  {agent.avatar}
                </span>
                <span style={activePanel === agent.id ? { color: agent.color } : {}}>
                  {agent.name}
                </span>
                <div 
                  className={`w-1.5 h-1.5 rounded-full ${
                    agent.status === 'online' ? 'bg-emerald-400' :
                    agent.status === 'busy' ? 'bg-amber-400 animate-pulse' :
                    agent.status === 'idle' ? 'bg-blue-400' :
                    'bg-slate-400'
                  }`} 
                />
                {sessions[agent.id].unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-[9px] flex items-center justify-center text-white font-bold">
                    {sessions[agent.id].unreadCount}
                  </span>
                )}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1">
          {/* Focus Mode Indicator */}
          {focusMode && (
            <Badge variant="default" className="h-7 gap-1.5 text-xs bg-amber-500">
              <Zap className="w-3 h-3" />
              Focus Mode
            </Badge>
          )}

          {/* Broadcast Mode */}
          <Button 
            variant={broadcastMode ? 'default' : 'ghost'} 
            size="sm" 
            className="h-8 gap-1.5 text-xs"
            onClick={() => setBroadcastMode(!broadcastMode)}
          >
            <Send className="w-3.5 h-3.5" />
            {broadcastMode ? 'Broadcasting' : 'Broadcast'}
          </Button>

          {/* Notifications */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 relative">
                <Bell className="w-4 h-4" />
                {unreadNotifications > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-500 text-[10px] flex items-center justify-center text-white font-medium">
                    {unreadNotifications}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle className="flex items-center justify-between">
                  <span>Notifications</span>
                  {notifications.length > 0 && (
                    <Button variant="ghost" size="sm" onClick={clearNotifications}>
                      Clear All
                    </Button>
                  )}
                </SheetTitle>
                <SheetDescription>
                  {unreadNotifications} unread notifications
                </SheetDescription>
              </SheetHeader>
              <ScrollArea className="h-[calc(100vh-120px)] mt-4">
                <div className="space-y-3">
                  {notifications.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <Bell className="w-8 h-8 mx-auto mb-2 opacity-30" />
                      <p className="text-sm">No notifications</p>
                    </div>
                  ) : (
                    notifications.map(notif => (
                      <div 
                        key={notif.id}
                        className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                          notif.type === 'error' ? 'border-red-500/30 bg-red-500/10' :
                          notif.type === 'warning' ? 'border-amber-500/30 bg-amber-500/10' :
                          notif.type === 'success' ? 'border-emerald-500/30 bg-emerald-500/10' :
                          notif.type === 'urgent' ? 'border-red-500/50 bg-red-500/20' :
                          'border-border bg-card'
                        } ${!notif.read ? 'bg-muted/50' : ''}`}
                        onClick={() => markNotificationRead(notif.id)}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`w-2 h-2 rounded-full ${
                            notif.type === 'error' ? 'bg-red-500' :
                            notif.type === 'warning' ? 'bg-amber-500' :
                            notif.type === 'success' ? 'bg-emerald-500' :
                            notif.type === 'urgent' ? 'bg-red-600 animate-pulse' :
                            'bg-blue-500'
                          }`} />
                          <span className="font-medium text-sm">{notif.title}</span>
                          {!notif.read && (
                            <Badge variant="default" className="text-[10px] h-4 ml-auto">New</Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">{notif.message}</p>
                        {notif.agentId && (
                          <Badge 
                            variant="outline" 
                            className="mt-2 text-xs"
                            style={{ borderColor: getAgentById(notif.agentId)?.color }}
                          >
                            {getAgentById(notif.agentId)?.name}
                          </Badge>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </ScrollArea>
            </SheetContent>
          </Sheet>

          {/* Settings */}
          <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Settings className="w-4 h-4" />
              </Button>
            </SheetTrigger>
            <SheetContent className="w-96">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Settings
                </SheetTitle>
                <SheetDescription>
                  Configure your autonomous team
                </SheetDescription>
              </SheetHeader>
              <ScrollArea className="h-[calc(100vh-120px)] mt-4">
                <div className="space-y-6">
                  {/* Daily Briefing */}
                  <div className="p-4 rounded-lg bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 border border-violet-500/20">
                    <h4 className="text-sm font-bold mb-2 flex items-center gap-2">
                      <Zap className="w-4 h-4 text-violet-500" />
                      Daily Briefing
                    </h4>
                    <p className="text-xs text-muted-foreground mb-3">{briefing.summary}</p>
                    <div className="space-y-2">
                      {briefing.highlights.slice(0, 3).map((h, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs">
                          <span 
                            className="w-4 h-4 rounded-full flex items-center justify-center text-[8px] text-white"
                            style={{ backgroundColor: getAgentById(h.agentId)?.color }}
                          >
                            {getAgentById(h.agentId)?.avatar}
                          </span>
                          <span className="text-muted-foreground">{h.achievement}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Appearance */}
                  <div>
                    <h4 className="text-sm font-medium mb-3">Appearance</h4>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-2">
                        {darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                        <span className="text-sm">Theme</span>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setDarkMode(!darkMode)}
                      >
                        {darkMode ? 'Dark' : 'Light'}
                      </Button>
                    </div>
                  </div>

                  {/* Agent Stats */}
                  <div>
                    <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      Agent Performance
                    </h4>
                    <div className="space-y-3">
                      {agents.map(agent => (
                        <div key={agent.id} className="p-3 rounded-lg bg-muted/50">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <span 
                                className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                                style={{ backgroundColor: agent.color }}
                              >
                                {agent.avatar}
                              </span>
                              <span className="font-medium text-sm">{agent.name}</span>
                            </div>
                            <Badge 
                              variant={agent.status === 'online' || agent.status === 'idle' ? 'default' : 'secondary'}
                              className="text-xs"
                            >
                              {agent.status}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                            <div>
                              <span className="block">{agent.metrics.tasksCompleted.toLocaleString()} tasks</span>
                            </div>
                            <div>
                              <span className="block">{(agent.metrics.tokensUsed / 1000000).toFixed(1)}M tokens</span>
                            </div>
                          </div>
                          <div className="mt-2">
                            <div className="flex items-center justify-between text-xs mb-1">
                              <span>Uptime</span>
                              <span>{agent.metrics.uptime}%</span>
                            </div>
                            <Progress value={agent.metrics.uptime} className="h-1" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Gateways */}
                  <div>
                    <h4 className="text-sm font-medium mb-3">Gateway Connections</h4>
                    <div className="space-y-2">
                      {agents.map(agent => (
                        <div key={agent.id} className="p-3 rounded-lg bg-muted/50">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-sm">{agent.name}</span>
                            <span className="text-xs text-muted-foreground">v{agent.version}</span>
                          </div>
                          <div className="text-xs text-muted-foreground font-mono">
                            {agent.gateway}
                          </div>
                          <div className="text-xs text-muted-foreground mt-1">
                            Heartbeat: every {agent.heartbeatInterval / 60}m
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Security */}
                  <div>
                    <h4 className="text-sm font-medium mb-3">Security</h4>
                    <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
                      <div className="flex items-center gap-2 mb-2">
                        <Shield className="w-4 h-4 text-emerald-500" />
                        <span className="text-sm font-medium text-emerald-500">Secure</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        All connections use mTLS encryption. Chat isolation enforced.
                        Cross-agent permission firewall active.
                      </p>
                    </div>
                  </div>

                  {/* Links */}
                  <div>
                    <h4 className="text-sm font-medium mb-3">Resources</h4>
                    <div className="space-y-1">
                      <Button variant="ghost" size="sm" className="w-full justify-start gap-2">
                        <BookOpen className="w-4 h-4" />
                        Documentation
                      </Button>
                      <Button variant="ghost" size="sm" className="w-full justify-start gap-2">
                        <Github className="w-4 h-4" />
                        GitHub Repository
                      </Button>
                      <Button variant="ghost" size="sm" className="w-full justify-start gap-2">
                        <Terminal className="w-4 h-4" />
                        API Reference
                      </Button>
                    </div>
                  </div>
                </div>
              </ScrollArea>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden">
        {/* Chat Panels */}
        <div className="flex-1 flex">
          {agents.map((agent, index) => (
            <div 
              key={agent.id}
              className={`flex-1 min-w-0 ${index < agents.length - 1 ? 'border-r border-border/50' : ''} ${
                activePanel === agent.id ? 'flex-[1.3]' : ''
              }`}
            >
              <AgentPanel
                agent={agent}
                session={sessions[agent.id]}
                trends={agent.id === 'viral' ? trends : undefined}
                codeMetrics={agent.id === 'forge' ? codeMetrics : undefined}
                systemHealth={agent.id === 'concierge' ? systemHealth : undefined}
                onSendMessage={(content) => handleSendMessage(agent.id, content)}
                isActive={activePanel === agent.id}
                onActivate={() => setActivePanel(agent.id)}
                focusMode={focusMode}
              />
            </div>
          ))}
        </div>

        {/* Shared Cortex Sidebar */}
        <div className={`transition-all duration-300 ${cortexExpanded ? 'w-96' : 'w-12'}`}>
          <SharedCortex
            contexts={sharedContexts}
            agents={agents}
            workflows={workflows}
            expanded={cortexExpanded}
            onToggle={() => setCortexExpanded(!cortexExpanded)}
          />
        </div>
      </main>

      {/* Task Orchestration Bar */}
      <TaskOrchestrationBar 
        agents={agents}
        workflows={workflows}
        onRunWorkflow={runWorkflow}
        onPauseWorkflow={pauseWorkflow}
        broadcastMode={broadcastMode}
        onToggleBroadcast={() => setBroadcastMode(!broadcastMode)}
        onBroadcast={handleBroadcast}
      />

      {/* Status Bar */}
      <AgentStatusBar 
        agents={agents}
        heartbeats={heartbeats}
        workflows={workflows}
        systemHealth={systemHealth}
        focusMode={focusMode}
        onToggleFocusMode={() => setFocusMode(!focusMode)}
      />
    </div>
  );
}

export default App;
