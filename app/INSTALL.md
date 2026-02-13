# ClawDeck Elite - Windows Installation Guide

## System Requirements

### Minimum Requirements
- **OS**: Windows 10 version 1903 or later (64-bit)
- **Processor**: Intel Core i3 or AMD equivalent
- **Memory**: 4 GB RAM
- **Storage**: 500 MB available space
- **Network**: Internet connection for agent communication

### Recommended Requirements
- **OS**: Windows 10/11 (64-bit)
- **Processor**: Intel Core i5 or AMD Ryzen 5
- **Memory**: 8 GB RAM
- **Storage**: 1 GB available space
- **Network**: Broadband internet connection

## Installation Options

### Option 1: MSI Installer (Recommended)

1. Download `ClawDeck-Elite-2.0.0.msi`
2. Double-click the installer
3. Follow the installation wizard
4. Choose installation location (default: `C:\Program Files\ClawDeck Elite`)
5. Complete installation
6. Launch from Start Menu or Desktop shortcut

### Option 2: Portable EXE

1. Download `ClawDeck-Elite-2.0.0.exe`
2. Extract to desired location
3. Run `ClawDeck Elite.exe`
4. No installation required

## First-Time Setup

### 1. Configure OpenClaw Gateways

Edit `config.yaml` in the installation directory:

```yaml
# ClawDeck Elite Configuration
version: "2.0.0"

# Agent Gateway Settings
gateways:
  viral:
    enabled: true
    host: localhost
    port: 3001
    protocol: ws
    auth_type: token
    auth_token: "your-viral-token-here"
    heartbeat_interval: 1800  # 30 minutes
    
  forge:
    enabled: true
    host: localhost
    port: 3002
    protocol: ws
    auth_type: token
    auth_token: "your-forge-token-here"
    heartbeat_interval: 1800
    
  blueprint:
    enabled: true
    host: localhost
    port: 3003
    protocol: ws
    auth_type: token
    auth_token: "your-blueprint-token-here"
    heartbeat_interval: 1800
    
  concierge:
    enabled: true
    host: localhost
    port: 3004
    protocol: ws
    auth_type: token
    auth_token: "your-concierge-token-here"
    heartbeat_interval: 1800

# Application Settings
settings:
  focus_mode: false
  notifications_enabled: true
  auto_start_agents: true
  theme: dark
  language: en-US

# Memory Storage
storage:
  path: "%APPDATA%/ClawDeck Elite/data"
  max_size_mb: 1000
  backup_enabled: true
```

### 2. Start OpenClaw Gateways

Before running ClawDeck Elite, ensure your OpenClaw agent gateways are running:

```bash
# Start each agent gateway
openclaw gateway --config agents/viral/ --port 3001
openclaw gateway --config agents/forge/ --port 3002
openclaw gateway --config agents/blueprint/ --port 3003
openclaw gateway --config agents/concierge/ --port 3004
```

### 3. Launch ClawDeck Elite

1. Start the application
2. Click "Connect All" to connect to all agent gateways
3. Verify connection status indicators turn green
4. Start collaborating with your autonomous team!

## Agent Configuration

### Customizing Agent Behavior

Each agent has configuration files in the `agents/` directory:

#### Viral (Social Media)
- `agents/viral/SOUL.md` - Personality and behavior
- `agents/viral/AGENTS.md` - Capabilities and constraints
- `agents/viral/VIRAL_MEMORY.md` - Brand voice and history
- `agents/viral/CONTENT_CALENDAR.md` - Scheduled content

#### Forge (Development)
- `agents/forge/SOUL.md` - Coding style and practices
- `agents/forge/AGENTS.md` - Technical capabilities
- `agents/forge/FORGE_MEMORY.md` - Code patterns
- `agents/forge/PROJECT_ROADMAP.md` - Sprint goals

#### Blueprint (Architecture)
- `agents/blueprint/SOUL.md` - Design philosophy
- `agents/blueprint/AGENTS.md` - Architectural scope
- `agents/blueprint/SYSTEM_ARCHITECTURE.md` - System design
- `agents/blueprint/TECH_RADAR.md` - Technology evaluations

#### Concierge (Coordination)
- `agents/concierge/SOUL.md` - Coordination style
- `agents/concierge/AGENTS.md` - Management scope
- `agents/concierge/MASTER_CALENDAR.md` - Unified schedule
- `agents/concierge/USER_PREFERENCES.md` - Personal settings

### Adjusting Autonomy Levels

Edit `autonomy_level` in each agent's SOUL.md:

- `full` - Agent acts independently
- `semi` - Agent asks for approval on major decisions
- `manual` - Agent waits for explicit user input

## Troubleshooting

### Connection Issues

**Problem**: Agents show "Disconnected" status

**Solutions**:
1. Verify OpenClaw gateways are running
2. Check firewall settings (allow ports 3001-3004)
3. Verify config.yaml has correct gateway URLs
4. Check network connectivity

### WebView2 Issues

**Problem**: Application shows blank screen

**Solutions**:
1. Install Microsoft Edge WebView2 Runtime
2. Download from: https://developer.microsoft.com/en-us/microsoft-edge/webview2/
3. Restart ClawDeck Elite

### Performance Issues

**Problem**: Application is slow or unresponsive

**Solutions**:
1. Close unnecessary applications
2. Check available RAM (minimum 4GB recommended)
3. Clear cache: Delete `%APPDATA%/ClawDeck Elite/cache`
4. Restart the application

### Agent Not Responding

**Problem**: Agent doesn't respond to messages

**Solutions**:
1. Check agent's gateway is running
2. Verify heartbeat status in Status Bar
3. Try disconnecting and reconnecting the agent
4. Check agent logs in `%APPDATA%/ClawDeck Elite/logs`

## Uninstallation

### MSI Uninstall

1. Open Windows Settings → Apps
2. Find "ClawDeck Elite"
3. Click Uninstall
4. Follow the uninstallation wizard

### Manual Uninstall (Portable)

1. Close ClawDeck Elite
2. Delete the application folder
3. Remove user data: `%APPDATA%/ClawDeck Elite`

## Updating

### Automatic Updates

ClawDeck Elite checks for updates automatically. When an update is available:

1. Click "Update Available" notification
2. Download and install the update
3. Restart the application

### Manual Update

1. Download the latest version
2. Run the installer (it will update existing installation)
3. Restart the application

## Support

### Documentation
- User Guide: https://docs.clawdeck.io
- API Reference: https://api.clawdeck.io
- OpenClaw Integration: https://openclaw.dev

### Community
- Discord: https://discord.gg/clawdeck
- GitHub: https://github.com/clawdeck/elite
- Twitter: @ClawDeck

### Reporting Issues

1. Check existing issues: https://github.com/clawdeck/elite/issues
2. Create new issue with:
   - Windows version
   - ClawDeck Elite version
   - Steps to reproduce
   - Error logs (from `%APPDATA%/ClawDeck Elite/logs`)

## License

ClawDeck Elite is licensed under the MIT License.

Copyright © 2025 ClawDeck Team
