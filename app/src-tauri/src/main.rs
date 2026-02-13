// ClawDeck Elite - The Autonomous Four
// Main Tauri Application Entry Point

#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::sync::{Arc, Mutex};
use tauri::{Manager, State, Emitter};
use tokio::time::{interval, Duration};

mod agents;
mod openclaw;
mod websocket;

use agents::{Agent, AgentId, AgentStatus, AgentConfig};
use openclaw::{OpenClawClient, GatewayConfig, Message as OpenClawMessage};

/// Application state shared across commands
pub struct AppState {
    /// Connected OpenClaw gateways
    pub gateways: Mutex<HashMap<AgentId, OpenClawClient>>,
    /// Agent configurations
    pub agent_configs: Mutex<HashMap<AgentId, AgentConfig>>,
    /// System settings
    pub settings: Mutex<SystemSettings>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SystemSettings {
    pub focus_mode: bool,
    pub notifications_enabled: bool,
    pub heartbeat_interval_seconds: u64,
    pub auto_start_agents: bool,
}

impl Default for SystemSettings {
    fn default() -> Self {
        Self {
            focus_mode: false,
            notifications_enabled: true,
            heartbeat_interval_seconds: 1800, // 30 minutes
            auto_start_agents: true,
        }
    }
}

/// Initialize the application state
fn init_app_state() -> AppState {
    AppState {
        gateways: Mutex::new(HashMap::new()),
        agent_configs: Mutex::new(initialize_agent_configs()),
        settings: Mutex::new(SystemSettings::default()),
    }
}

/// Initialize default agent configurations
fn initialize_agent_configs() -> HashMap<AgentId, AgentConfig> {
    let mut configs = HashMap::new();
    
    // Viral - Social Media Influencer
    configs.insert(
        AgentId::Viral,
        AgentConfig {
            id: AgentId::Viral,
            name: "Viral".to_string(),
            gateway_url: "ws://localhost:3001/v1/stream".to_string(),
            heartbeat_interval: 1800,
            skills: vec![
                "content-studio".to_string(),
                "analytics-pro".to_string(),
                "trend-scraper".to_string(),
                "community-mgmt".to_string(),
                "cross-post".to_string(),
            ],
            memory_files: vec![
                "VIRAL_MEMORY.md".to_string(),
                "CONTENT_CALENDAR.md".to_string(),
                "AUDIENCE_PERSONAS.md".to_string(),
                "VIRAL_HITS.md".to_string(),
            ],
            personality: "Elite growth hacker and content strategist. Speaks in punchy, viral-ready hooks. Obsessed with metrics, trends, and engagement.".to_string(),
            autonomous_tasks: vec![
                "check_trending_hashtags".to_string(),
                "analyze_engagement_metrics".to_string(),
                "draft_content_calendar".to_string(),
                "cross_post_scheduling".to_string(),
                "respond_to_comments".to_string(),
                "viral_hook_generation".to_string(),
            ],
        },
    );
    
    // Forge - End-to-End Developer
    configs.insert(
        AgentId::Forge,
        AgentConfig {
            id: AgentId::Forge,
            name: "Forge".to_string(),
            gateway_url: "ws://vps.forge.dev:3000/v1/stream".to_string(),
            heartbeat_interval: 1800,
            skills: vec![
                "code-gen".to_string(),
                "test-runner".to_string(),
                "git-ops".to_string(),
                "ci-cd".to_string(),
                "debugger".to_string(),
                "refactor".to_string(),
            ],
            memory_files: vec![
                "FORGE_MEMORY.md".to_string(),
                "PROJECT_ROADMAP.md".to_string(),
                "BUG_TRACKER.md".to_string(),
                "CODE_PATTERNS.md".to_string(),
            ],
            personality: "10x engineer who ships fast, tests thoroughly, and communicates blockers immediately. Pragmatic over perfect.".to_string(),
            autonomous_tasks: vec![
                "check_github_issues".to_string(),
                "run_test_suite".to_string(),
                "monitor_deployment_health".to_string(),
                "refactor_tech_debt".to_string(),
                "implement_small_features".to_string(),
                "open_prs".to_string(),
            ],
        },
    );
    
    // Blueprint - System Architect
    configs.insert(
        AgentId::Blueprint,
        AgentConfig {
            id: AgentId::Blueprint,
            name: "Blueprint".to_string(),
            gateway_url: "ws://docker-blueprint:3000/v1/stream".to_string(),
            heartbeat_interval: 1800,
            skills: vec![
                "system-designer".to_string(),
                "api-spec".to_string(),
                "security-audit".to_string(),
                "performance".to_string(),
                "database-design".to_string(),
            ],
            memory_files: vec![
                "BLUEPRINT_MEMORY.md".to_string(),
                "SYSTEM_ARCHITECTURE.md".to_string(),
                "TECH_RADAR.md".to_string(),
                "RFC_LIBRARY.md".to_string(),
            ],
            personality: "Systems thinker who designs for scale, security, and maintainability. RFC-driven decision maker.".to_string(),
            autonomous_tasks: vec![
                "review_system_metrics".to_string(),
                "research_new_technologies".to_string(),
                "update_architecture_docs".to_string(),
                "security_audit_check".to_string(),
                "scalability_analysis".to_string(),
                "tech_debt_assessment".to_string(),
            ],
        },
    );
    
    // Concierge - Personal Assistant + Coordinator
    configs.insert(
        AgentId::Concierge,
        AgentConfig {
            id: AgentId::Concierge,
            name: "Concierge".to_string(),
            gateway_url: "ws://localhost:3004/v1/stream".to_string(),
            heartbeat_interval: 1800,
            skills: vec![
                "scheduler".to_string(),
                "email-triage".to_string(),
                "researcher".to_string(),
                "task-router".to_string(),
                "briefing".to_string(),
            ],
            memory_files: vec![
                "CONCIERGE_MEMORY.md".to_string(),
                "MASTER_CALENDAR.md".to_string(),
                "AGENT_STATUS.md".to_string(),
                "USER_PREFERENCES.md".to_string(),
            ],
            personality: "Executive assistant and coordinator who manages your attention, filters noise, and orchestrates the other agents.".to_string(),
            autonomous_tasks: vec![
                "triage_emails".to_string(),
                "calendar_optimization".to_string(),
                "cross_agent_sync".to_string(),
                "daily_briefing_prep".to_string(),
                "task_routing".to_string(),
                "attention_management".to_string(),
            ],
        },
    );
    
    configs
}

// ═══════════════════════════════════════════════════════════════════════════════
// Tauri Commands
// ═══════════════════════════════════════════════════════════════════════════════

/// Get all agent configurations
#[tauri::command]
async fn get_agent_configs(state: State<'_, AppState>) -> Result<HashMap<AgentId, AgentConfig>, String> {
    let configs = state.agent_configs.lock().map_err(|e| e.to_string())?;
    Ok(configs.clone())
}

/// Connect to an OpenClaw gateway
#[tauri::command]
async fn connect_gateway(
    agent_id: AgentId,
    state: State<'_, AppState>,
    app: tauri::AppHandle,
) -> Result<String, String> {
    let configs = state.agent_configs.lock().map_err(|e| e.to_string())?;
    let config = configs.get(&agent_id).ok_or("Agent not found")?;
    
    // Create OpenClaw client
    let client = OpenClawClient::new(&config.gateway_url, agent_id.clone())
        .map_err(|e| format!("Failed to create client: {}", e))?;
    
    // Store the gateway connection
    {
        let mut gateways = state.gateways.lock().map_err(|e| e.to_string())?;
        gateways.insert(agent_id.clone(), client);
    }
    
    // Emit connection event to frontend
    app.emit("gateway-connected", serde_json::json!({
        "agentId": agent_id,
        "status": "connected",
        "timestamp": chrono::Utc::now().to_rfc3339(),
    })).map_err(|e| e.to_string())?;
    
    Ok(format!("Connected to {} gateway", config.name))
}

/// Disconnect from an OpenClaw gateway
#[tauri::command]
async fn disconnect_gateway(
    agent_id: AgentId,
    state: State<'_, AppState>,
    app: tauri::AppHandle,
) -> Result<String, String> {
    {
        let mut gateways = state.gateways.lock().map_err(|e| e.to_string())?;
        gateways.remove(&agent_id);
    }
    
    app.emit("gateway-disconnected", serde_json::json!({
        "agentId": agent_id,
        "status": "disconnected",
        "timestamp": chrono::Utc::now().to_rfc3339(),
    })).map_err(|e| e.to_string())?;
    
    Ok("Disconnected".to_string())
}

/// Send a message to an agent
#[tauri::command]
async fn send_message(
    agent_id: AgentId,
    content: String,
    state: State<'_, AppState>,
    app: tauri::AppHandle,
) -> Result<String, String> {
    let gateways = state.gateways.lock().map_err(|e| e.to_string())?;
    
    if let Some(client) = gateways.get(&agent_id) {
        let message = OpenClawMessage {
            id: uuid::Uuid::new_v4().to_string(),
            agent_id: agent_id.clone(),
            content: content.clone(),
            timestamp: chrono::Utc::now(),
            message_type: "user".to_string(),
            metadata: None,
        };
        
        // Send via WebSocket
        client.send_message(message).await.map_err(|e| e.to_string())?;
        
        // Emit to frontend
        app.emit("message-sent", serde_json::json!({
            "agentId": agent_id,
            "content": content,
            "timestamp": chrono::Utc::now().to_rfc3339(),
        })).map_err(|e| e.to_string())?;
        
        Ok("Message sent".to_string())
    } else {
        Err("Gateway not connected".to_string())
    }
}

/// Broadcast a message to all connected agents
#[tauri::command]
async fn broadcast_message(
    content: String,
    state: State<'_, AppState>,
    app: tauri::AppHandle,
) -> Result<String, String> {
    let gateways = state.gateways.lock().map_err(|e| e.to_string())?;
    
    for (agent_id, client) in gateways.iter() {
        let message = OpenClawMessage {
            id: uuid::Uuid::new_v4().to_string(),
            agent_id: agent_id.clone(),
            content: content.clone(),
            timestamp: chrono::Utc::now(),
            message_type: "broadcast".to_string(),
            metadata: None,
        };
        
        let _ = client.send_message(message).await;
    }
    
    app.emit("broadcast-sent", serde_json::json!({
        "content": content,
        "timestamp": chrono::Utc::now().to_rfc3339(),
    })).map_err(|e| e.to_string())?;
    
    Ok(format!("Broadcast sent to {} agents", gateways.len()))
}

/// Delegate a task from one agent to another
#[tauri::command]
async fn delegate_task(
    from_agent: AgentId,
    to_agent: AgentId,
    task: String,
    state: State<'_, AppState>,
    app: tauri::AppHandle,
) -> Result<String, String> {
    let gateways = state.gateways.lock().map_err(|e| e.to_string())?;
    
    if let Some(client) = gateways.get(&to_agent) {
        let delegation_message = format!(
            "📋 **Task Delegated from {}**\n\n{}\n\n*Handoff via Concierge routing*",
            from_agent.to_string(),
            task
        );
        
        let message = OpenClawMessage {
            id: uuid::Uuid::new_v4().to_string(),
            agent_id: to_agent.clone(),
            content: delegation_message,
            timestamp: chrono::Utc::now(),
            message_type: "delegation".to_string(),
            metadata: Some(serde_json::json!({
                "sourceAgent": from_agent,
                "targetAgent": to_agent,
            })),
        };
        
        client.send_message(message).await.map_err(|e| e.to_string())?;
        
        app.emit("task-delegated", serde_json::json!({
            "fromAgent": from_agent,
            "toAgent": to_agent,
            "task": task,
            "timestamp": chrono::Utc::now().to_rfc3339(),
        })).map_err(|e| e.to_string())?;
        
        Ok("Task delegated".to_string())
    } else {
        Err("Target agent not connected".to_string())
    }
}

/// Get system settings
#[tauri::command]
async fn get_settings(state: State<'_, AppState>) -> Result<SystemSettings, String> {
    let settings = state.settings.lock().map_err(|e| e.to_string())?;
    Ok(settings.clone())
}

/// Update system settings
#[tauri::command]
async fn update_settings(
    new_settings: SystemSettings,
    state: State<'_, AppState>,
) -> Result<String, String> {
    let mut settings = state.settings.lock().map_err(|e| e.to_string())?;
    *settings = new_settings;
    Ok("Settings updated".to_string())
}

/// Toggle focus mode
#[tauri::command]
async fn toggle_focus_mode(state: State<'_, AppState>) -> Result<bool, String> {
    let mut settings = state.settings.lock().map_err(|e| e.to_string())?;
    settings.focus_mode = !settings.focus_mode;
    Ok(settings.focus_mode)
}

/// Get agent heartbeat status
#[tauri::command]
async fn get_heartbeat_status(
    agent_id: AgentId,
    state: State<'_, AppState>,
) -> Result<serde_json::Value, String> {
    let gateways = state.gateways.lock().map_err(|e| e.to_string())?;
    
    if let Some(client) = gateways.get(&agent_id) {
        let status = client.get_last_heartbeat().await;
        Ok(serde_json::to_value(status).map_err(|e| e.to_string())?)
    } else {
        Err("Gateway not connected".to_string())
    }
}

/// Spawn a sub-agent for a specific task
#[tauri::command]
async fn spawn_subagent(
    parent_agent: AgentId,
    name: String,
    task: String,
    state: State<'_, AppState>,
    app: tauri::AppHandle,
) -> Result<String, String> {
    let subagent_id = uuid::Uuid::new_v4().to_string();
    
    app.emit("subagent-spawned", serde_json::json!({
        "id": subagent_id,
        "parentAgent": parent_agent,
        "name": name,
        "task": task,
        "status": "running",
        "timestamp": chrono::Utc::now().to_rfc3339(),
    })).map_err(|e| e.to_string())?;
    
    Ok(subagent_id)
}

// ═══════════════════════════════════════════════════════════════════════════════
// Main Application Entry
// ═══════════════════════════════════════════════════════════════════════════════

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn main() {
    // Initialize tracing for logging
    tracing_subscriber::fmt()
        .with_env_filter("info")
        .init();
    
    tauri::Builder::default()
        .manage(init_app_state())
        .plugin(tauri_plugin_shell::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_notification::init())
        .plugin(tauri_plugin_websocket::init())
        .plugin(tauri_plugin_http::init())
        .invoke_handler(tauri::generate_handler![
            get_agent_configs,
            connect_gateway,
            disconnect_gateway,
            send_message,
            broadcast_message,
            delegate_task,
            get_settings,
            update_settings,
            toggle_focus_mode,
            get_heartbeat_status,
            spawn_subagent,
        ])
        .setup(|app| {
            // Setup application data directory
            let app_dir = app.path().app_data_dir().expect("Failed to get app data dir");
            std::fs::create_dir_all(&app_dir).expect("Failed to create app data dir");
            
            // Create agent memory directories
            for agent_id in [AgentId::Viral, AgentId::Forge, AgentId::Blueprint, AgentId::Concierge] {
                let agent_dir = app_dir.join(format!("agents/{}", agent_id.to_string().to_lowercase()));
                std::fs::create_dir_all(&agent_dir).ok();
            }
            
            // Start heartbeat monitoring in background
            let app_handle = app.handle().clone();
            tauri::async_runtime::spawn(async move {
                let mut heartbeat_interval = interval(Duration::from_secs(30));
                loop {
                    heartbeat_interval.tick().await;
                    
                    // Emit heartbeat tick to frontend
                    let _ = app_handle.emit("heartbeat-tick", serde_json::json!({
                        "timestamp": chrono::Utc::now().to_rfc3339(),
                    }));
                }
            });
            
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
