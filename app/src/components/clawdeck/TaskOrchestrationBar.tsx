import { useState } from 'react';
import { 
  Play, Pause, Square, ArrowRight, Plus, Trash2, Save, 
  Workflow, Sparkles, Bot, Send, Megaphone,
  Code, Shield, Calendar
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import type { Agent, AgentId, Workflow as WorkflowType, WorkflowStep } from '@/types';

interface TaskOrchestrationBarProps {
  agents: Agent[];
  workflows: WorkflowType[];
  onRunWorkflow: (id: string) => void;
  onPauseWorkflow: (id: string) => void;
  broadcastMode: boolean;
  onToggleBroadcast: () => void;
  onBroadcast: (message: string) => void;
}

export function TaskOrchestrationBar({ 
  agents, 
  workflows, 
  onRunWorkflow, 
  onPauseWorkflow,
  onBroadcast
}: TaskOrchestrationBarProps) {
  const [isCreating, setIsCreating] = useState(false);
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [broadcastMessage, setBroadcastMessage] = useState('');
  const [newWorkflowName, setNewWorkflowName] = useState('');
  const [newWorkflowDesc, setNewWorkflowDesc] = useState('');
  const [newSteps, setNewSteps] = useState<Partial<WorkflowStep>[]>([
    { agentId: '' as AgentId, skill: '', instruction: '', status: 'pending', dependencies: [] }
  ]);

  const addStep = () => {
    setNewSteps([...newSteps, { agentId: '' as AgentId, skill: '', instruction: '', status: 'pending', dependencies: [] }]);
  };

  const removeStep = (index: number) => {
    setNewSteps(newSteps.filter((_, i) => i !== index));
  };

  const updateStep = (index: number, field: keyof WorkflowStep, value: string) => {
    const updated = [...newSteps];
    updated[index] = { ...updated[index], [field]: value };
    setNewSteps(updated);
  };

  const saveWorkflow = () => {
    if (newWorkflowName && newSteps.every(s => s.agentId && s.skill)) {
      setIsCreating(false);
      setNewWorkflowName('');
      setNewWorkflowDesc('');
      setNewSteps([{ agentId: '' as AgentId, skill: '', instruction: '', status: 'pending', dependencies: [] }]);
    }
  };

  const handleBroadcast = () => {
    if (broadcastMessage.trim()) {
      onBroadcast(broadcastMessage.trim());
      setBroadcastMessage('');
      setIsBroadcasting(false);
    }
  };

  const getAgentById = (id: AgentId) => agents.find(a => a.id === id);

  const getStatusColor = (status: WorkflowType['status']) => {
    switch (status) {
      case 'running':
        return 'bg-emerald-500';
      case 'completed':
        return 'bg-blue-500';
      case 'failed':
        return 'bg-red-500';
      case 'paused':
        return 'bg-amber-500';
      default:
        return 'bg-slate-500';
    }
  };

  const getAgentIcon = (agentId: AgentId) => {
    switch (agentId) {
      case 'viral':
        return <Megaphone className="w-3 h-3" />;
      case 'forge':
        return <Code className="w-3 h-3" />;
      case 'blueprint':
        return <Shield className="w-3 h-3" />;
      case 'concierge':
        return <Calendar className="w-3 h-3" />;
      default:
        return <Bot className="w-3 h-3" />;
    }
  };

  return (
    <div className="border-t border-border/50 bg-card/30">
      <div className="flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
            <Workflow className="w-3.5 h-3.5 text-blue-400" />
          </div>
          <span className="font-semibold text-sm">Task Orchestration</span>
          
          {/* Quick Workflow Badges */}
          <div className="flex items-center gap-2">
            {workflows.slice(0, 2).map(wf => (
              <Badge 
                key={wf.id} 
                variant="outline" 
                className="text-xs gap-1.5 cursor-pointer hover:bg-muted"
              >
                <div className={`w-1.5 h-1.5 rounded-full ${getStatusColor(wf.status)}`} />
                {wf.name}
              </Badge>
            ))}
            {workflows.length > 2 && (
              <Badge variant="outline" className="text-xs">
                +{workflows.length - 2} more
              </Badge>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Broadcast Button */}
          <Dialog open={isBroadcasting} onOpenChange={setIsBroadcasting}>
            <DialogTrigger asChild>
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-7 gap-1.5 text-xs"
              >
                <Send className="w-3.5 h-3.5" />
                Broadcast
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Send className="w-5 h-5" />
                  Broadcast to All Agents
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <p className="text-sm text-muted-foreground">
                  Send a message to all 4 agents simultaneously. Each will respond based on their expertise.
                </p>
                <Textarea
                  placeholder="e.g., Standup meeting - what did everyone accomplish today?"
                  value={broadcastMessage}
                  onChange={(e) => setBroadcastMessage(e.target.value)}
                  className="min-h-[100px]"
                />
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsBroadcasting(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleBroadcast} disabled={!broadcastMessage.trim()}>
                    <Send className="w-4 h-4 mr-1.5" />
                    Broadcast
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* New Workflow Button */}
          <Dialog open={isCreating} onOpenChange={setIsCreating}>
            <DialogTrigger asChild>
              <Button variant="ghost" size="sm" className="h-7 gap-1.5 text-xs">
                <Plus className="w-3.5 h-3.5" />
                New Workflow
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Workflow className="w-5 h-5" />
                  Create Autonomous Workflow
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Workflow Name</label>
                  <Input
                    placeholder="e.g., Feature Launch Pipeline"
                    value={newWorkflowName}
                    onChange={(e) => setNewWorkflowName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Description</label>
                  <Input
                    placeholder="What does this workflow accomplish?"
                    value={newWorkflowDesc}
                    onChange={(e) => setNewWorkflowDesc(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Steps</label>
                  <ScrollArea className="max-h-64">
                    <div className="space-y-3">
                      {newSteps.map((step, index) => (
                        <div key={index} className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
                          <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium">
                            {index + 1}
                          </div>
                          <Select
                            value={step.agentId}
                            onValueChange={(v) => updateStep(index, 'agentId', v as AgentId)}
                          >
                            <SelectTrigger className="w-32">
                              <SelectValue placeholder="Agent" />
                            </SelectTrigger>
                            <SelectContent>
                              {agents.map(agent => (
                                <SelectItem key={agent.id} value={agent.id}>
                                  <div className="flex items-center gap-2">
                                    <span 
                                      className="w-4 h-4 rounded-full flex items-center justify-center text-[10px] text-white"
                                      style={{ backgroundColor: agent.color }}
                                    >
                                      {agent.avatar}
                                    </span>
                                    {agent.name}
                                  </div>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <Select
                            value={step.skill}
                            onValueChange={(v) => updateStep(index, 'skill', v)}
                          >
                            <SelectTrigger className="w-36">
                              <SelectValue placeholder="Skill" />
                            </SelectTrigger>
                            <SelectContent>
                              {step.agentId && getAgentById(step.agentId as AgentId)?.skills.map(skill => (
                                <SelectItem key={skill.id} value={skill.name}>
                                  {skill.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <Input
                            placeholder="Instruction"
                            value={step.instruction}
                            onChange={(e) => updateStep(index, 'instruction', e.target.value)}
                            className="flex-1"
                          />
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive"
                            onClick={() => removeStep(index)}
                            disabled={newSteps.length === 1}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                  <Button variant="outline" size="sm" className="mt-3 w-full" onClick={addStep}>
                    <Plus className="w-4 h-4 mr-1.5" />
                    Add Step
                  </Button>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsCreating(false)}>
                    Cancel
                  </Button>
                  <Button onClick={saveWorkflow}>
                    <Save className="w-4 h-4 mr-1.5" />
                    Save Workflow
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Active Workflows */}
      <div className="px-4 pb-3">
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
          {workflows.map(workflow => (
            <div 
              key={workflow.id}
              className="flex-shrink-0 w-80 p-3 rounded-lg border border-border/50 bg-card/50"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className={`w-4 h-4 ${
                    workflow.status === 'running' ? 'text-amber-500 animate-pulse' : 'text-muted-foreground'
                  }`} />
                  <span className="font-medium text-sm">{workflow.name}</span>
                </div>
                <div className="flex items-center gap-1">
                  {workflow.status === 'running' ? (
                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => onPauseWorkflow(workflow.id)}>
                      <Pause className="w-3.5 h-3.5" />
                    </Button>
                  ) : (
                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => onRunWorkflow(workflow.id)}>
                      <Play className="w-3.5 h-3.5" />
                    </Button>
                  )}
                  <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive">
                    <Square className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mb-3">{workflow.description}</p>
              <div className="flex items-center gap-1">
                {workflow.steps.map((step, i) => (
                  <div key={step.id} className="flex items-center">
                    <div 
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] ${
                        step.status === 'completed' ? 'text-white' :
                        step.status === 'running' ? 'text-white animate-pulse' :
                        'text-muted-foreground'
                      }`}
                      style={{ 
                        backgroundColor: step.status === 'completed' || step.status === 'running'
                          ? getAgentById(step.agentId)?.color 
                          : 'hsl(var(--muted))'
                      }}
                      title={`${getAgentById(step.agentId)?.name}: ${step.skill}`}
                    >
                      {getAgentIcon(step.agentId)}
                    </div>
                    {i < workflow.steps.length - 1 && (
                      <ArrowRight className="w-3 h-3 mx-0.5 text-muted-foreground" />
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-2 text-xs text-muted-foreground">
                {workflow.steps.filter(s => s.status === 'completed').length} of {workflow.steps.length} steps complete
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
