# ClawDeck Elite — The Autonomous Four

A native Windows desktop application for orchestrating **4 master autonomous agents** with OpenClaw integration, heartbeat-driven autonomy, and specialized domain expertise.

![ClawDeck Elite](https://ztrlvkshzjb26.ok.kimi.link)

## The Autonomous Four

| Agent | Emoji | Archetype | Role | Primary Skills |
|-------|-------|-----------|------|----------------|
| **Viral** 🚀 | Growth Hacker | Social Media Influencer | Content Studio, Analytics, Trend Scraper |
| **Forge** ⚡ | 10x Engineer | End-to-End Developer | Code Gen, Test Runner, CI/CD, Debugger |
| **Blueprint** 🏗️ | Systems Thinker | System Architect | System Design, API Spec, Security Audit |
| **Concierge** 🎯 | Executive Assistant | Coordinator | Scheduler, Task Router, Briefing |

## Features

### 🎯 Tri-Panel Layout with Context Isolation
- **4 isolated chat panels** with independent WebSocket connections
- Each agent maintains exclusive session boundaries
- No message leakage between panels
- Real-time typing indicators and connection status

### 🧠 Shared Cortex (Context Hub)
- Cross-Agent Memory Fabric with vector DB
- Context sharing between agents with relevance scoring
- Project-based context organization
- Visual handoff tracking

### ⚡ Heartbeat-Driven Autonomy
- Each agent runs autonomous heartbeats every 30 minutes
- Proactive task execution without human input
- Health monitoring with real-time status
- Autonomous action logging

### 🔄 Task Orchestration
- Visual workflow builder with drag-and-drop
- Multi-step agent pipelines
- Blueprint → Forge → Viral → Concierge handoffs
- Broadcast messaging to all agents

### 📊 Specialized Agent Panels
Each agent has a domain-specific view with real-time data:

**Viral Panel:**
- Trending hashtags and engagement metrics
- Content calendar management
- Cross-platform analytics

**Forge Panel:**
- Git commit history and test status
- Deployment pipeline visualization
- Code coverage metrics

**Blueprint Panel:**
- RFC management and security audits
- Performance metrics and system health
- Architecture documentation

**Concierge Panel:**
- Agent status overview
- Calendar integration
- System resource monitoring
- Daily briefing generation

## Windows Installation

### System Requirements
- **OS**: Windows 10 version 1903+ (64-bit) or Windows 11
- **Memory**: 4 GB RAM minimum (8 GB recommended)
- **Storage**: 500 MB available space
- **Network**: Internet connection for agent communication

### Installation Steps

1. **Download the installer**
   ```
   ClawDeck-Elite-2.0.0.msi
   ```

2. **Run the installer**
   - Double-click the MSI file
   - Follow the installation wizard
   - Default location: `C:\Program Files\ClawDeck Elite`

3. **Configure OpenClaw Gateways**
   Edit `config.yaml` in the installation directory:
   ```yaml
   gateways:
     viral:
       host: localhost
       port: 3001
       auth_token: "your-token"
     forge:
       host: localhost
       port: 3002
       auth_token: "your-token"
     blueprint:
       host: localhost
       port: 3003
       auth_token: "your-token"
     concierge:
       host: localhost
       port: 3004
       auth_token: "your-token"
   ```

4. **Launch and Connect**
   - Start ClawDeck Elite from Start Menu
   - Click "Connect All" to connect to agent gateways
   - Start collaborating!

See [INSTALL.md](INSTALL.md) for detailed installation instructions.

## Building from Source

### Prerequisites
- Node.js 18+
- Rust/Cargo
- Windows SDK (for Windows builds)

### Build Steps

```bash
# Clone the repository
git clone https://github.com/yourusername/clawdeck-elite.git
cd clawdeck-elite

# Install dependencies
npm install

# Build for Windows (using PowerShell)
npm run windows:build

# Or using batch file
npm run windows:build:bat
```

Output files:
- `src-tauri/target/release/ClawDeck Elite.exe` (Portable)
- `src-tauri/target/release/bundle/msi/*.msi` (Installer)
- `src-tauri/target/release/bundle/nsis/*.exe` (Setup)

## Agent Configuration

Each agent has detailed configuration files in the `agents/` directory:

### Viral (Social Media Influencer)
- `agents/viral/SOUL.md` - Personality, voice, and behavior
- `agents/viral/AGENTS.md` - Capabilities and constraints
- Autonomous tasks: trend monitoring, content drafting, engagement analysis

### Forge (End-to-End Developer)
- `agents/forge/SOUL.md` - Coding style and practices
- `agents/forge/AGENTS.md` - Technical capabilities
- Autonomous tasks: issue monitoring, test running, deployment

### Blueprint (System Architect)
- `agents/blueprint/SOUL.md` - Design philosophy
- `agents/blueprint/AGENTS.md` - Architectural scope
- Autonomous tasks: security audits, RFC drafting, performance analysis

### Concierge (Coordinator)
- `agents/concierge/SOUL.md` - Coordination style
- `agents/concierge/AGENTS.md` - Management scope
- Autonomous tasks: email triage, calendar optimization, task routing

## Usage

### Chat with Agents
1. Click any agent tab to activate their panel
2. Type your message and press Enter
3. Switch to specialized tab for domain-specific views

### Delegate Tasks
```
/delegate forge Implement the auth system Blueprint designed
```

### Broadcast to All Agents
Click the **Broadcast** button and send a message to all 4 agents simultaneously.

### Focus Mode
Enable **Focus Mode** to silence notifications while maintaining chat functionality.

## OpenClaw Integration

ClawDeck Elite integrates with OpenClaw's native APIs:

- **Gateway WebSocket**: `/v1/stream` for real-time chat
- **Sessions API**: `/v1/sessions/{id}/send` for cross-agent messaging
- **Memory API**: `/v1/memory/search` for semantic retrieval
- **Skills API**: `/v1/skills/execute` for skill execution
- **Heartbeat API**: Health checks every 30 minutes

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    CONCIERGE (Coordinator)                      │
│         [Human Interface] [Task Router] [Life Admin]            │
└──────────────┬────────────────────────────────┬─────────────────┘
               │                                │
    ┌──────────┴──────────┐          ┌──────────┴──────────┐
    │    VIRAL (Growth)   │          │   FORGE (Builder)   │
    │  - TikTok/IG/Twit   │          │   - Full-stack Dev  │
    │  - Trend analysis   │          │   - Ship features   │
    │  - Community mgmt   │          │   - 24/7 coding     │
    └──────────┬──────────┘          └──────────┬──────────┘
               │                                │
               └──────────┬─────────────────────┘
                          │
               ┌──────────┴──────────┐
               │ BLUEPRINT (Design)  │
               │  - System design    │
               │  - API architecture │
               │  - Tech decisions   │
               └─────────────────────┘
```

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Enter` | Send message |
| `Shift + Enter` | New line in message |
| `/delegate <agent> <task>` | Delegate task to agent |
| `Ctrl/Cmd + B` | Toggle broadcast mode |
| `Ctrl/Cmd + F` | Toggle focus mode |

## Project Structure

```
clawdeck-elite/
├── agents/                    # Agent configuration files
│   ├── viral/
│   │   ├── SOUL.md           # Personality & behavior
│   │   └── AGENTS.md         # Capabilities & constraints
│   ├── forge/
│   ├── blueprint/
│   └── concierge/
├── src/                       # Frontend React application
│   ├── components/clawdeck/  # UI components
│   ├── hooks/                # React hooks
│   └── types/                # TypeScript definitions
├── src-tauri/                 # Rust backend
│   ├── src/
│   │   ├── main.rs           # Application entry
│   │   ├── agents.rs         # Agent definitions
│   │   └── openclaw.rs       # OpenClaw integration
│   └── Cargo.toml
├── build-windows.bat         # Windows build script
├── build-windows.ps1         # PowerShell build script
└── INSTALL.md                # Installation guide
```

## Technology Stack

- **Frontend**: React + TypeScript + Vite + Tailwind CSS
- **Backend**: Rust + Tauri
- **UI Components**: shadcn/ui + Radix UI
- **State Management**: React Hooks
- **Build Tool**: Tauri (Windows native packaging)

## Success Metrics

| Metric | Target |
|--------|--------|
| Autonomy | 80% of tasks without human input |
| Quality | Viral: 10% engagement, Forge: <2 bugs/feature, Blueprint: 10x scale |
| Coordination | Zero dropped handoffs between agents |
| Interactive Latency | <500ms response time |
| Uptime | 99.9% across all agents |

## Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details.

## License

MIT License - see [LICENSE](LICENSE) for details.

## Support

- Documentation: https://docs.clawdeck.io
- GitHub Issues: https://github.com/clawdeck/elite/issues
- Discord: https://discord.gg/clawdeck

---

**Built with ❤️ for the OpenClaw community**  
*Local-first. Privacy-hardened. Autonomous AI tooling.*
