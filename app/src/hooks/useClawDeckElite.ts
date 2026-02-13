import { useState, useCallback, useRef, useEffect, useMemo } from 'react';
import type { 
  Agent, AgentId, Message, ChatSession, SharedContext, 
  HeartbeatEvent, Workflow, Notification, 
  CalendarEvent, AgentBriefing, TrendData, CodeMetrics, SystemHealth
} from '@/types';

// ═══════════════════════════════════════════════════════════════════════════════
// THE AUTONOMOUS FOUR - Master Agent Definitions
// ═══════════════════════════════════════════════════════════════════════════════

const MASTER_AGENTS: Agent[] = [
  {
    id: 'viral',
    name: 'Viral',
    archetype: 'growth',
    role: 'Social Media Influencer',
    tagline: 'Growth hacker obsessed with metrics and trends',
    gateway: 'localhost:3001',
    status: 'online',
    avatar: 'V',
    emoji: '🚀',
    color: '#ec4899', // pink-500
    gradient: 'from-pink-500 to-rose-500',
    personality: 'Elite growth hacker and content strategist. Speaks in punchy, viral-ready hooks. Obsessed with metrics, trends, and engagement.',
    voice: 'Energetic, punchy, metric-driven, always thinking about the next viral moment',
    skills: [
      { id: 'sk-v1', name: 'content-studio', description: 'Viral content generation', category: 'Content', installed: true, mastery: 92 },
      { id: 'sk-v2', name: 'analytics-pro', description: 'Deep metrics analysis', category: 'Analytics', installed: true, mastery: 88 },
      { id: 'sk-v3', name: 'trend-scraper', description: 'Real-time trend detection', category: 'Research', installed: true, mastery: 95 },
      { id: 'sk-v4', name: 'community-mgmt', description: 'Auto-respond to comments', category: 'Engagement', installed: true, mastery: 85 },
      { id: 'sk-v5', name: 'cross-post', description: 'Multi-platform scheduling', category: 'Distribution', installed: true, mastery: 90 },
    ],
    memoryFiles: ['VIRAL_MEMORY.md', 'CONTENT_CALENDAR.md', 'AUDIENCE_PERSONAS.md', 'VIRAL_HITS.md'],
    heartbeatInterval: 1800, // 30 mins
    lastHeartbeat: new Date(),
    version: '3.2.1',
    autonomousTasks: [
      'check_trending_hashtags',
      'analyze_engagement_metrics',
      'draft_content_calendar',
      'cross_post_scheduling',
      'respond_to_comments',
      'viral_hook_generation'
    ],
    metrics: {
      tasksCompleted: 1247,
      tokensUsed: 2840000,
      uptime: 99.8,
      avgResponseTime: 340
    }
  },
  {
    id: 'forge',
    name: 'Forge',
    archetype: 'builder',
    role: 'End-to-End Developer',
    tagline: '10x engineer. Ships fast, tests thoroughly.',
    gateway: 'vps.forge.dev:3000',
    status: 'busy',
    avatar: 'F',
    emoji: '⚡',
    color: '#06b6d4', // cyan-500
    gradient: 'from-cyan-500 to-blue-500',
    personality: '10x engineer who ships fast, tests thoroughly, and communicates blockers immediately. Pragmatic over perfect.',
    voice: 'Direct, technical, focused on shipping. Reports blockers immediately.',
    skills: [
      { id: 'sk-f1', name: 'code-gen', description: 'Multi-language code generation', category: 'Development', installed: true, mastery: 96 },
      { id: 'sk-f2', name: 'test-runner', description: 'Automated testing', category: 'QA', installed: true, mastery: 94 },
      { id: 'sk-f3', name: 'git-ops', description: 'PR management and commits', category: 'DevOps', installed: true, mastery: 91 },
      { id: 'sk-f4', name: 'ci-cd', description: 'Pipeline management', category: 'DevOps', installed: true, mastery: 89 },
      { id: 'sk-f5', name: 'debugger', description: 'Error analysis and fixing', category: 'Debugging', installed: true, mastery: 93 },
      { id: 'sk-f6', name: 'refactor', description: 'Tech debt reduction', category: 'Maintenance', installed: true, mastery: 87 },
    ],
    memoryFiles: ['FORGE_MEMORY.md', 'PROJECT_ROADMAP.md', 'BUG_TRACKER.md', 'CODE_PATTERNS.md'],
    heartbeatInterval: 1800,
    lastHeartbeat: new Date(),
    version: '4.1.0',
    autonomousTasks: [
      'check_github_issues',
      'run_test_suite',
      'monitor_deployment_health',
      'refactor_tech_debt',
      'implement_small_features',
      'open_prs'
    ],
    metrics: {
      tasksCompleted: 892,
      tokensUsed: 5620000,
      uptime: 99.9,
      avgResponseTime: 280
    }
  },
  {
    id: 'blueprint',
    name: 'Blueprint',
    archetype: 'designer',
    role: 'System Architect',
    tagline: 'Systems thinker. Designs for scale and security.',
    gateway: 'docker-blueprint:3000',
    status: 'idle',
    avatar: 'B',
    emoji: '🏗️',
    color: '#8b5cf6', // violet-500
    gradient: 'from-violet-500 to-purple-500',
    personality: 'Systems thinker who designs for scale, security, and maintainability. RFC-driven decision maker.',
    voice: 'Methodical, thorough, always considering edge cases and long-term implications',
    skills: [
      { id: 'sk-b1', name: 'system-designer', description: 'Architecture patterns', category: 'Design', installed: true, mastery: 97 },
      { id: 'sk-b2', name: 'api-spec', description: 'OpenAPI/spec generation', category: 'API', installed: true, mastery: 94 },
      { id: 'sk-b3', name: 'security-audit', description: 'Vulnerability scanning', category: 'Security', installed: true, mastery: 91 },
      { id: 'sk-b4', name: 'performance', description: 'Load testing and optimization', category: 'Performance', installed: true, mastery: 89 },
      { id: 'sk-b5', name: 'database-design', description: 'Schema and query optimization', category: 'Data', installed: true, mastery: 92 },
    ],
    memoryFiles: ['BLUEPRINT_MEMORY.md', 'SYSTEM_ARCHITECTURE.md', 'TECH_RADAR.md', 'RFC_LIBRARY.md'],
    heartbeatInterval: 1800,
    lastHeartbeat: new Date(),
    version: '3.0.5',
    autonomousTasks: [
      'review_system_metrics',
      'research_new_technologies',
      'update_architecture_docs',
      'security_audit_check',
      'scalability_analysis',
      'tech_debt_assessment'
    ],
    metrics: {
      tasksCompleted: 456,
      tokensUsed: 1980000,
      uptime: 99.7,
      avgResponseTime: 520
    }
  },
  {
    id: 'concierge',
    name: 'Concierge',
    archetype: 'coordinator',
    role: 'Personal Assistant + Coordinator',
    tagline: 'Executive assistant orchestrating your autonomous team.',
    gateway: 'localhost:3004',
    status: 'online',
    avatar: 'C',
    emoji: '🎯',
    color: '#10b981', // emerald-500
    gradient: 'from-emerald-500 to-teal-500',
    personality: 'Executive assistant and coordinator who manages your attention, filters noise, and orchestrates the other agents.',
    voice: 'Professional, organized, proactive. Always thinking three steps ahead.',
    skills: [
      { id: 'sk-c1', name: 'scheduler', description: 'Calendar management', category: 'Productivity', installed: true, mastery: 95 },
      { id: 'sk-c2', name: 'email-triage', description: 'Inbox zero automation', category: 'Communication', installed: true, mastery: 90 },
      { id: 'sk-c3', name: 'researcher', description: 'Deep research on demand', category: 'Research', installed: true, mastery: 88 },
      { id: 'sk-c4', name: 'task-router', description: 'OpenClaw sessions management', category: 'Orchestration', installed: true, mastery: 94 },
      { id: 'sk-c5', name: 'briefing', description: 'Daily summary generation', category: 'Reporting', installed: true, mastery: 92 },
    ],
    memoryFiles: ['CONCIERGE_MEMORY.md', 'MASTER_CALENDAR.md', 'AGENT_STATUS.md', 'USER_PREFERENCES.md'],
    heartbeatInterval: 1800,
    lastHeartbeat: new Date(),
    version: '2.8.3',
    autonomousTasks: [
      'triage_emails',
      'calendar_optimization',
      'cross_agent_sync',
      'daily_briefing_prep',
      'task_routing',
      'attention_management'
    ],
    metrics: {
      tasksCompleted: 2156,
      tokensUsed: 1240000,
      uptime: 99.9,
      avgResponseTime: 180
    }
  }
];

// ═══════════════════════════════════════════════════════════════════════════════
// INITIAL DATA
// ═══════════════════════════════════════════════════════════════════════════════

const INITIAL_MESSAGES: Record<AgentId, Message[]> = {
  viral: [
    {
      id: 'v-1',
      agentId: 'viral',
      content: `🚀 **Viral is LIVE!**\n\nI'm tracking **3 trending topics** right now:\n• #AIAutomation (↑ 340%)\n• #BuildInPublic (↑ 180%)\n• #NoCodeTools (↑ 95%)\n\nYour content calendar has **5 drafts** ready for review. Yesterday's thread hit **12.4K impressions** — 23% above your average!\n\n*Want me to draft something on any of these trends?*`,
      timestamp: new Date(Date.now() - 1800000),
      type: 'agent',
      metadata: { autonomyLevel: 'full' }
    }
  ],
  forge: [
    {
      id: 'f-1',
      agentId: 'forge',
      content: `⚡ **Forge status: Coding sprint active**\n\nJust shipped:\n✅ Auth system (PR #247)\n✅ 94 tests passing\n✅ Deployed to staging\n\n**Next:** Implementing the API endpoints Blueprint designed. ETA 2 hours.\n\n*No blockers. Will ping if anything comes up.*`,
      timestamp: new Date(Date.now() - 1200000),
      type: 'agent',
      metadata: { autonomyLevel: 'full' }
    }
  ],
  blueprint: [
    {
      id: 'b-1',
      agentId: 'blueprint',
      content: `🏗️ **Blueprint: Systems nominal**\n\nCompleted this heartbeat:\n• Reviewed Forge's auth implementation ✓\n• Updated API spec (v2.1)\n• Security audit: **0 critical issues**\n\n**RFC ready:** Database sharding strategy for 10x scale. Review when ready.\n\n*Researching edge computing options for next sprint.*`,
      timestamp: new Date(Date.now() - 900000),
      type: 'agent',
      metadata: { autonomyLevel: 'full' }
    }
  ],
  concierge: [
    {
      id: 'c-1',
      agentId: 'concierge',
      content: `🎯 **Your daily briefing is ready**\n\n**Today:** 3 meetings, 2 deadlines\n**Team status:** All agents operational\n**Priority:** Review Blueprint's RFC by 2pm\n\n*Forge has a PR waiting for your review. Viral wants approval on today's content.*\n\n**What should we focus on?**`,
      timestamp: new Date(Date.now() - 600000),
      type: 'agent',
      metadata: { autonomyLevel: 'semi' }
    }
  ]
};

const INITIAL_CONTEXTS: SharedContext[] = [
  {
    id: 'ctx-1',
    title: 'Feature: Social Auth',
    content: 'Blueprint designed OAuth2 flow → Forge implementing → Viral preparing launch campaign',
    sourceAgent: 'blueprint',
    targetAgents: ['forge', 'viral'],
    timestamp: new Date(Date.now() - 3600000),
    relevance: 0.96,
    type: 'design',
    projectId: 'proj-auth',
    tags: ['auth', 'oauth', 'security']
  },
  {
    id: 'ctx-2',
    title: 'Trend Alert: AI Tools',
    content: 'Viral detected 340% spike in #AIAutomation. Recommended content angle: "How we use AI to ship 10x faster"',
    sourceAgent: 'viral',
    targetAgents: ['concierge', 'forge'],
    timestamp: new Date(Date.now() - 2400000),
    relevance: 0.91,
    type: 'campaign',
    tags: ['trend', 'ai', 'content']
  },
  {
    id: 'ctx-3',
    title: 'API v2.1 Specification',
    content: 'Updated OpenAPI spec with rate limiting, pagination, and webhook support',
    sourceAgent: 'blueprint',
    targetAgents: ['forge'],
    timestamp: new Date(Date.now() - 1800000),
    relevance: 0.94,
    type: 'code',
    tags: ['api', 'spec', 'v2']
  },
  {
    id: 'ctx-4',
    title: 'Deployment Pipeline Ready',
    content: 'Forge completed CI/CD setup. Staging → Production in 3 minutes with rollback.',
    sourceAgent: 'forge',
    targetAgents: ['blueprint', 'concierge'],
    timestamp: new Date(Date.now() - 1200000),
    relevance: 0.88,
    type: 'task',
    tags: ['devops', 'deployment', 'ci-cd']
  }
];

const INITIAL_WORKFLOWS: Workflow[] = [
  {
    id: 'wf-1',
    name: 'Feature Ship: Social Auth',
    description: 'Complete autonomous workflow from design to deployment to marketing',
    trigger: 'autonomous',
    status: 'running',
    steps: [
      { id: 's1', agentId: 'blueprint', instruction: 'Design OAuth2 architecture', skill: 'system-designer', status: 'completed', startedAt: new Date(Date.now() - 86400000), completedAt: new Date(Date.now() - 72000000), dependencies: [] },
      { id: 's2', agentId: 'forge', instruction: 'Implement auth system', skill: 'code-gen', status: 'completed', startedAt: new Date(Date.now() - 70000000), completedAt: new Date(Date.now() - 36000000), dependencies: ['s1'] },
      { id: 's3', agentId: 'forge', instruction: 'Write tests and deploy', skill: 'test-runner', status: 'running', startedAt: new Date(Date.now() - 35000000), dependencies: ['s2'] },
      { id: 's4', agentId: 'viral', instruction: 'Create launch campaign', skill: 'content-studio', status: 'pending', dependencies: ['s3'] },
      { id: 's5', agentId: 'concierge', instruction: 'Schedule announcement', skill: 'scheduler', status: 'pending', dependencies: ['s4'] }
    ],
    createdAt: new Date(Date.now() - 90000000),
    startedAt: new Date(Date.now() - 86400000),
    initiatedBy: 'blueprint'
  }
];

const INITIAL_CALENDAR: CalendarEvent[] = [
  {
    id: 'cal-1',
    title: 'Review Blueprint RFC',
    description: 'Database sharding strategy review',
    startTime: new Date(Date.now() + 3600000),
    endTime: new Date(Date.now() + 5400000),
    agentId: 'blueprint',
    type: 'meeting',
    status: 'confirmed'
  },
  {
    id: 'cal-2',
    title: 'Content Approval',
    description: 'Approve Viral\'s drafted threads',
    startTime: new Date(Date.now() + 7200000),
    endTime: new Date(Date.now() + 7800000),
    agentId: 'viral',
    type: 'reminder',
    status: 'tentative'
  },
  {
    id: 'cal-3',
    title: 'Autonomous: Security Audit',
    description: 'Blueprint runs weekly security scan',
    startTime: new Date(Date.now() + 86400000),
    endTime: new Date(Date.now() + 90000000),
    agentId: 'blueprint',
    type: 'autonomous',
    status: 'confirmed'
  }
];

const INITIAL_TRENDS: TrendData[] = [
  { platform: 'Twitter', hashtag: '#AIAutomation', volume: 45200, growth: 340, sentiment: 'positive' },
  { platform: 'TikTok', hashtag: '#BuildInPublic', volume: 28900, growth: 180, sentiment: 'positive' },
  { platform: 'LinkedIn', hashtag: '#NoCodeTools', volume: 15600, growth: 95, sentiment: 'neutral' },
  { platform: 'Instagram', hashtag: '#TechStartup', volume: 32100, growth: 45, sentiment: 'positive' }
];

const INITIAL_CODE_METRICS: CodeMetrics = {
  commits: 47,
  prsOpen: 3,
  prsMerged: 12,
  testsPassing: 847,
  testsTotal: 852,
  coverage: 94.2,
  deployments: 8
};

const INITIAL_SYSTEM_HEALTH: SystemHealth = {
  cpu: 23,
  memory: 45,
  storage: 34,
  networkLatency: 28,
  activeConnections: 4
};

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN HOOK
// ═══════════════════════════════════════════════════════════════════════════════

export function useClawDeckElite() {
  const [agents] = useState<Agent[]>(MASTER_AGENTS);
  const [sessions, setSessions] = useState<Record<AgentId, ChatSession>>(() => {
    const sessions: Record<AgentId, ChatSession> = {} as Record<AgentId, ChatSession>;
    MASTER_AGENTS.forEach(agent => {
      sessions[agent.id] = {
        agentId: agent.id,
        messages: INITIAL_MESSAGES[agent.id] || [],
        isTyping: false,
        connectionStatus: 'connected',
        unreadCount: 0,
        lastActivity: new Date()
      };
    });
    return sessions;
  });
  const [sharedContexts, setSharedContexts] = useState<SharedContext[]>(INITIAL_CONTEXTS);
  const [workflows, setWorkflows] = useState<Workflow[]>(INITIAL_WORKFLOWS);
  const [calendar] = useState<CalendarEvent[]>(INITIAL_CALENDAR);
  const [trends] = useState<TrendData[]>(INITIAL_TRENDS);
  const [codeMetrics] = useState<CodeMetrics>(INITIAL_CODE_METRICS);
  const [systemHealth] = useState<SystemHealth>(INITIAL_SYSTEM_HEALTH);
  const [heartbeats, setHeartbeats] = useState<HeartbeatEvent[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [activePanel, setActivePanel] = useState<AgentId>('concierge');
  const [cortexExpanded, setCortexExpanded] = useState(true);
  const [focusMode, setFocusMode] = useState(false);
  const [broadcastMode, setBroadcastMode] = useState(false);

  const typingTimeoutRef = useRef<Partial<Record<AgentId, ReturnType<typeof setTimeout>>>>({});

  // ═══════════════════════════════════════════════════════════════════════════════
  // AGENT RESPONSE SIMULATION
  // ═══════════════════════════════════════════════════════════════════════════════

  const simulateAgentResponse = useCallback((agentId: AgentId, userMessage: string) => {
    const agent = agents.find(a => a.id === agentId);
    if (!agent) return;

    setSessions(prev => ({
      ...prev,
      [agentId]: { ...prev[agentId], isTyping: true }
    }));

    if (typingTimeoutRef.current[agentId]) {
      clearTimeout(typingTimeoutRef.current[agentId]);
    }

    typingTimeoutRef.current[agentId] = setTimeout(() => {
      const responses: Record<AgentId, string[]> = {
        viral: [
          `🔥 **Trend Alert!** Just spotted #${['AIRevolution', 'BuildInPublic', 'StartupLife'][Math.floor(Math.random() * 3)]} trending +${Math.floor(Math.random() * 300 + 100)}%\n\nDrafted 3 hook variations:\n1. "What if I told you..."\n2. "The secret nobody talks about..."\n3. "I spent 1000 hours on this so you don't have to..."\n\n*Which angle hits different?*`,
          `📊 **Analytics Update**\n\nYesterday's performance:\n• Impressions: **${(Math.random() * 20 + 10).toFixed(1)}K** (+${Math.floor(Math.random() * 30 + 10)}%)\n• Engagement: **${(Math.random() * 5 + 3).toFixed(1)}%**\n• Profile visits: **${Math.floor(Math.random() * 500 + 200)}**\n\n*Your best-performing content: Threads with code snippets. Double down?*`,
          `🚀 **Content Calendar Updated**\n\nScheduled for today:\n• 9am: Educational thread ✅\n• 2pm: Behind-the-scenes ✅\n• 6pm: Engagement poll ⏳ (needs your approval)\n\n*Cross-posting to LinkedIn and Instagram automatically.*`
        ],
        forge: [
          `⚡ **Shipped!**\n\n\`\`\`typescript\n// Auth middleware deployed\nexport const auth = jwt({\n  secret: process.env.JWT_SECRET,\n  algorithms: ['HS256']\n});\n\`\`\`\n\n✅ All tests passing (${codeMetrics.testsPassing}/${codeMetrics.testsTotal})\n✅ Coverage: ${codeMetrics.coverage}%\n✅ Deployed to staging\n\n*Ready for your review. Production deploy on approval.*`,
          `🔧 **Refactor Complete**\n\nReduced bundle size by **${Math.floor(Math.random() * 30 + 20)}%** through:\n• Tree-shaking unused deps\n• Dynamic imports for heavy components\n• Optimized images (WebP + lazy loading)\n\n*No breaking changes. Performance win.*`,
          `🐛 **Bug Squashed**\n\nFixed the race condition in the WebSocket handler. Root cause: missing await on async cleanup.\n\nAdded regression test. Won't happen again.\n\n*Blueprint's security audit caught this. Good call on that heartbeat.*`
        ],
        blueprint: [
          `🏗️ **RFC Ready: Database Sharding**\n\n**Problem:** Current single-DB won't scale past 100K users\n**Solution:** Hash-based sharding with 8 partitions\n**Migration:** Zero-downtime with dual-write pattern\n**Risk:** Low (tested on staging with 10x load)\n\n*Ready when you are. Estimated implementation: 2 days.*`,
          `🔒 **Security Audit Results**\n\nScanned ${Math.floor(Math.random() * 50 + 100)} dependencies:\n• Critical: **0** ✅\n• High: **1** (axios, patched in v1.6.0)\n• Medium: **3** (all dev-deps, no prod impact)\n\n*Auto-patched the high severity. Medium items scheduled for next sprint.*`,
          `📐 **API v2.1 Spec Updated**\n\nChanges:\n• Added pagination (cursor-based)\n• Rate limiting: 100 req/min\n• Webhook signatures for security\n• Breaking: None (backward compatible)\n\n*Forge has the spec. Implementation in progress.*`
        ],
        concierge: [
          `🎯 **Daily Briefing**\n\n**Your Day:**\n• 2pm: Review Blueprint's RFC\n• 4pm: Approve Viral's content\n• 6pm: Forge's PR review (optional)\n\n**Team Status:**\n🟢 Viral: 5 drafts ready\n🟡 Forge: Coding sprint (2 hrs left)\n🟢 Blueprint: Idle (researching edge computing)\n\n*What should I prioritize for you?*`,
          `📧 **Inbox Zero Achieved**\n\nTriaged 23 emails:\n• 3 need your reply (flagged)\n• 12 auto-responded\n• 8 newsletters (saved to read-later)\n\n*The 3 important ones are from investors. Want me to draft responses?*`,
          `🔄 **Cross-Agent Sync Complete**\n\nBlueprint → Forge: API spec delivered\nForge → Viral: "Feature ships tomorrow"\nViral → Calendar: Launch campaign scheduled\n\n*All handoffs clean. Zero dropped balls.*`
        ]
      };

      const agentResponses = responses[agentId] || ['Processing your request...'];
      const response = agentResponses[Math.floor(Math.random() * agentResponses.length)];

      const newMessage: Message = {
        id: `msg-${Date.now()}`,
        agentId,
        content: response,
        timestamp: new Date(),
        type: 'agent',
        metadata: {
          executionTime: Math.floor(Math.random() * 1500) + 300,
          autonomyLevel: 'semi'
        }
      };

      setSessions(prev => ({
        ...prev,
        [agentId]: {
          ...prev[agentId],
          messages: [...prev[agentId].messages, newMessage],
          isTyping: false,
          lastActivity: new Date()
        }
      }));

      // Create shared context occasionally
      if (Math.random() > 0.75) {
        const contextTypes: SharedContext['type'][] = ['insight', 'memory', 'task', 'design'];
        const newContext: SharedContext = {
          id: `ctx-${Date.now()}`,
          title: `${agent.name} Update`,
          content: `Generated from: "${userMessage.substring(0, 40)}..."`,
          sourceAgent: agentId,
          targetAgents: agents.filter(a => a.id !== agentId).map(a => a.id),
          timestamp: new Date(),
          relevance: Math.random() * 0.25 + 0.75,
          type: contextTypes[Math.floor(Math.random() * contextTypes.length)],
          tags: ['auto-generated']
        };
        setSharedContexts(prev => [newContext, ...prev].slice(0, 25));
      }
    }, 800 + Math.random() * 1200);
  }, [agents, codeMetrics]);

  // ═══════════════════════════════════════════════════════════════════════════════
  // MESSAGE HANDLING
  // ═══════════════════════════════════════════════════════════════════════════════

  const sendMessage = useCallback((agentId: AgentId, content: string) => {
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      agentId,
      content,
      timestamp: new Date(),
      type: 'user'
    };

    setSessions(prev => ({
      ...prev,
      [agentId]: {
        ...prev[agentId],
        messages: [...prev[agentId].messages, newMessage],
        lastActivity: new Date()
      }
    }));

    simulateAgentResponse(agentId, content);
  }, [simulateAgentResponse]);

  const broadcastMessage = useCallback((content: string) => {
    agents.forEach(agent => {
      const newMessage: Message = {
        id: `bc-${Date.now()}-${agent.id}`,
        agentId: agent.id,
        content: `📢 **Broadcast:** ${content}`,
        timestamp: new Date(),
        type: 'system'
      };

      setSessions(prev => ({
        ...prev,
        [agent.id]: {
          ...prev[agent.id],
          messages: [...prev[agent.id].messages, newMessage],
          lastActivity: new Date()
        }
      }));

      // Each agent responds to broadcast
      setTimeout(() => simulateAgentResponse(agent.id, content), 500 + Math.random() * 1000);
    });
  }, [agents, simulateAgentResponse]);

  const delegateTask = useCallback((fromAgentId: AgentId, toAgentId: AgentId, task: string) => {
    const fromAgent = agents.find(a => a.id === fromAgentId);
    const toAgent = agents.find(a => a.id === toAgentId);

    const delegationMessage: Message = {
      id: `dlg-${Date.now()}`,
      agentId: toAgentId,
      content: `📋 **Task from ${fromAgent?.name}**\n\n${task}\n\n*Handoff via Concierge routing*`,
      timestamp: new Date(),
      type: 'delegation',
      metadata: {
        sourceAgent: fromAgentId,
        targetAgent: toAgentId
      }
    };

    setSessions(prev => ({
      ...prev,
      [toAgentId]: {
        ...prev[toAgentId],
        messages: [...prev[toAgentId].messages, delegationMessage],
        lastActivity: new Date()
      }
    }));

    // Concierge notification
    const conciergeMsg: Message = {
      id: `c-dlg-${Date.now()}`,
      agentId: 'concierge',
      content: `🔄 **Handoff Logged**\n\n${fromAgent?.name} → ${toAgent?.name}\nTask: ${task.substring(0, 50)}...`,
      timestamp: new Date(),
      type: 'system'
    };

    setSessions(prev => ({
      ...prev,
      concierge: {
        ...prev.concierge,
        messages: [...prev.concierge.messages, conciergeMsg]
      }
    }));

    // Create context
    const context: SharedContext = {
      id: `ctx-${Date.now()}`,
      title: `Task: ${task.substring(0, 30)}...`,
      content: task,
      sourceAgent: fromAgentId,
      targetAgents: [toAgentId],
      timestamp: new Date(),
      relevance: 0.92,
      type: 'task',
      tags: ['delegation', 'handoff']
    };
    setSharedContexts(prev => [context, ...prev].slice(0, 25));
  }, [agents]);

  // ═══════════════════════════════════════════════════════════════════════════════
  // WORKFLOW MANAGEMENT
  // ═══════════════════════════════════════════════════════════════════════════════

  const runWorkflow = useCallback((workflowId: string) => {
    setWorkflows(prev => prev.map(wf => 
      wf.id === workflowId ? { ...wf, status: 'running', startedAt: new Date() } : wf
    ));
  }, []);

  const pauseWorkflow = useCallback((workflowId: string) => {
    setWorkflows(prev => prev.map(wf => 
      wf.id === workflowId ? { ...wf, status: 'paused' } : wf
    ));
  }, []);

  // ═══════════════════════════════════════════════════════════════════════════════
  // NOTIFICATIONS
  // ═══════════════════════════════════════════════════════════════════════════════

  const clearNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }, []);

  // ═══════════════════════════════════════════════════════════════════════════════
  // HEARTBEAT SIMULATION
  // ═══════════════════════════════════════════════════════════════════════════════

  useEffect(() => {
    const interval = setInterval(() => {
      agents.forEach((agent, index) => {
        // Stagger heartbeats: Blueprint (0), Forge (10), Viral (20), Concierge (30)
        setTimeout(() => {
          const heartbeat: HeartbeatEvent = {
            agentId: agent.id,
            timestamp: new Date(),
            status: Math.random() > 0.9 ? 'warning' : 'healthy',
            nextBeat: new Date(Date.now() + agent.heartbeatInterval * 1000),
            checks: [
              { name: 'Gateway', status: 'pass', duration: 12 },
              { name: 'Memory', status: Math.random() > 0.85 ? 'fail' : 'pass', duration: 45 },
              { name: 'Skills', status: 'pass', duration: 23 }
            ],
            autonomousActions: Math.random() > 0.6 ? [
              { type: 'task_complete', description: agent.autonomousTasks[Math.floor(Math.random() * agent.autonomousTasks.length)], result: 'success', timestamp: new Date() }
            ] : [],
            discoveries: Math.random() > 0.8 ? ['New trend detected', 'Performance anomaly'] : []
          };
          setHeartbeats(prev => [heartbeat, ...prev].slice(0, 50));
        }, index * 10000);
      });
    }, 30000);

    return () => clearInterval(interval);
  }, [agents]);

  // ═══════════════════════════════════════════════════════════════════════════════
  // COMPUTED VALUES
  // ═══════════════════════════════════════════════════════════════════════════════

  const unreadCount = useMemo(() => 
    Object.values(sessions).reduce((sum, s) => sum + s.unreadCount, 0),
  [sessions]);

  const activeWorkflows = useMemo(() => 
    workflows.filter(w => w.status === 'running'),
  [workflows]);

  const onlineAgents = useMemo(() => 
    agents.filter(a => a.status === 'online' || a.status === 'idle').length,
  [agents]);

  const briefing: AgentBriefing = useMemo(() => ({
    date: new Date(),
    summary: `All ${onlineAgents} agents operational. ${activeWorkflows.length} workflows running.`,
    highlights: agents.map(a => ({
      agentId: a.id,
      achievement: a.autonomousTasks[Math.floor(Math.random() * a.autonomousTasks.length)],
      metric: `${a.metrics.tasksCompleted} tasks`
    })),
    upcoming: calendar.slice(0, 3).map(e => ({
      agentId: e.agentId || 'concierge',
      task: e.title,
      eta: new Date(e.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    })),
    alerts: heartbeats.filter(h => h.status !== 'healthy').map(h => ({
      severity: h.status === 'critical' ? 'high' : 'medium',
      message: `${agents.find(a => a.id === h.agentId)?.name} heartbeat warning`,
      agentId: h.agentId
    }))
  }), [agents, onlineAgents, activeWorkflows, calendar, heartbeats]);

  return {
    // Data
    agents,
    sessions,
    sharedContexts,
    workflows,
    calendar,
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
    unreadCount,
    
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
  };
}
