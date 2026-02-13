// OpenClaw Gateway Integration Module
// Handles WebSocket communication with OpenClaw agents

use crate::agents::{AgentHeartbeat, AgentId, AgentStatus, CheckStatus, HealthCheck};
use serde::{Deserialize, Serialize};
use std::sync::{Arc, Mutex};
use tokio::sync::mpsc;

/// OpenClaw Gateway Configuration
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct GatewayConfig {
    pub url: String,
    pub agent_id: AgentId,
    pub auth_token: Option<String>,
    pub heartbeat_interval_seconds: u64,
}

/// OpenClaw Message Structure
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Message {
    pub id: String,
    #[serde(rename = "agentId")]
    pub agent_id: AgentId,
    pub content: String,
    pub timestamp: chrono::DateTime<chrono::Utc>,
    #[serde(rename = "type")]
    pub message_type: String,
    pub metadata: Option<serde_json::Value>,
}

/// OpenClaw WebSocket Client
pub struct OpenClawClient {
    config: GatewayConfig,
    connection_state: Arc<Mutex<ConnectionState>>,
    message_tx: mpsc::UnboundedSender<Message>,
    message_rx: Arc<Mutex<mpsc::UnboundedReceiver<Message>>>,
    last_heartbeat: Arc<Mutex<Option<AgentHeartbeat>>>,
}

/// Connection state
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum ConnectionState {
    Disconnected,
    Connecting,
    Connected,
    Error,
}

impl OpenClawClient {
    /// Create a new OpenClaw client
    pub fn new(gateway_url: &str, agent_id: AgentId) -> Result<Self, Box<dyn std::error::Error>> {
        let (tx, rx) = mpsc::unbounded_channel();
        
        Ok(Self {
            config: GatewayConfig {
                url: gateway_url.to_string(),
                agent_id,
                auth_token: None,
                heartbeat_interval_seconds: 1800,
            },
            connection_state: Arc::new(Mutex::new(ConnectionState::Disconnected)),
            message_tx: tx,
            message_rx: Arc::new(Mutex::new(rx)),
            last_heartbeat: Arc::new(Mutex::new(None)),
        })
    }
    
    /// Connect to the OpenClaw gateway
    pub async fn connect(&self) -> Result<(), Box<dyn std::error::Error>> {
        {
            let mut state = self.connection_state.lock().map_err(|e| e.to_string())?;
            *state = ConnectionState::Connecting;
        }
        
        // In a real implementation, this would establish a WebSocket connection
        // For now, we simulate a successful connection
        {
            let mut state = self.connection_state.lock().map_err(|e| e.to_string())?;
            *state = ConnectionState::Connected;
        }
        
        Ok(())
    }
    
    /// Disconnect from the gateway
    pub async fn disconnect(&self) -> Result<(), Box<dyn std::error::Error>> {
        {
            let mut state = self.connection_state.lock().map_err(|e| e.to_string())?;
            *state = ConnectionState::Disconnected;
        }
        
        Ok(())
    }
    
    /// Send a message to the agent
    pub async fn send_message(&self, message: Message) -> Result<(), Box<dyn std::error::Error>> {
        let state = self.connection_state.lock().map_err(|e| e.to_string())?;
        
        if *state != ConnectionState::Connected {
            return Err("Not connected to gateway".into());
        }
        
        // In a real implementation, this would send via WebSocket
        // For now, we just queue the message
        self.message_tx.send(message).map_err(|e| e.to_string())?;
        
        Ok(())
    }
    
    /// Receive a message from the agent
    pub async fn receive_message(&self) -> Option<Message> {
        if let Ok(mut rx) = self.message_rx.lock() {
            rx.try_recv().ok()
        } else {
            None
        }
    }
    
    /// Get the current connection state
    pub fn get_connection_state(&self) -> ConnectionState {
        self.connection_state
            .lock()
            .map(|s| *s)
            .unwrap_or(ConnectionState::Error)
    }
    
    /// Get the last heartbeat
    pub async fn get_last_heartbeat(&self) -> Option<AgentHeartbeat> {
        self.last_heartbeat
            .lock()
            .map(|h| h.clone())
            .ok()
            .flatten()
    }
    
    /// Update the last heartbeat
    pub fn update_heartbeat(&self, heartbeat: AgentHeartbeat) -> Result<(), String> {
        let mut last = self.last_heartbeat.lock().map_err(|e| e.to_string())?;
        *last = Some(heartbeat);
        Ok(())
    }
    
    /// Get agent configuration from OpenClaw
    pub async fn get_agent_config(&self) -> Result<serde_json::Value, Box<dyn std::error::Error>> {
        // In a real implementation, this would fetch from the gateway
        // For now, return a mock configuration
        Ok(serde_json::json!({
            "agentId": self.config.agent_id,
            "status": "active",
            "version": "2.0.0",
            "capabilities": ["chat", "autonomous", "skills"],
        }))
    }
    
    /// Execute a skill on the agent
    pub async fn execute_skill(
        &self,
        skill_name: &str,
        params: serde_json::Value,
    ) -> Result<serde_json::Value, Box<dyn std::error::Error>> {
        // In a real implementation, this would call the OpenClaw skills API
        Ok(serde_json::json!({
            "skill": skill_name,
            "params": params,
            "status": "executed",
            "result": null,
        }))
    }
    
    /// Spawn a sub-agent for a specific task
    pub async fn spawn_subagent(
        &self,
        name: &str,
        task: &str,
    ) -> Result<String, Box<dyn std::error::Error>> {
        // In a real implementation, this would use OpenClaw's sessions_spawn
        let subagent_id = uuid::Uuid::new_v4().to_string();
        Ok(subagent_id)
    }
    
    /// Send a message to another agent via sessions_send
    pub async fn send_to_agent(
        &self,
        target_agent: AgentId,
        message: &str,
    ) -> Result<(), Box<dyn std::error::Error>> {
        // In a real implementation, this would use OpenClaw's sessions_send
        Ok(())
    }
    
    /// Search memory across all agents
    pub async fn search_memory(
        &self,
        query: &str,
    ) -> Result<Vec<serde_json::Value>, Box<dyn std::error::Error>> {
        // In a real implementation, this would use OpenClaw's memory_search
        Ok(vec![])
    }
}

/// OpenClaw Control API Client
pub struct OpenClawControlClient {
    base_url: String,
    auth_token: Option<String>,
}

impl OpenClawControlClient {
    /// Create a new control API client
    pub fn new(base_url: &str, auth_token: Option<String>) -> Self {
        Self {
            base_url: base_url.to_string(),
            auth_token,
        }
    }
    
    /// List all active sessions
    pub async fn list_sessions(&self) -> Result<Vec<serde_json::Value>, reqwest::Error> {
        let client = reqwest::Client::new();
        let mut request = client.get(format!("{}/api/v1/sessions", self.base_url));
        
        if let Some(token) = &self.auth_token {
            request = request.header("Authorization", format!("Bearer {}", token));
        }
        
        let response = request.send().await?;
        let sessions = response.json().await?;
        Ok(sessions)
    }
    
    /// Get session history
    pub async fn get_session_history(
        &self,
        session_id: &str,
    ) -> Result<Vec<Message>, reqwest::Error> {
        let client = reqwest::Client::new();
        let mut request = client.get(format!("{}/api/v1/sessions/{}/history", self.base_url, session_id));
        
        if let Some(token) = &self.auth_token {
            request = request.header("Authorization", format!("Bearer {}", token));
        }
        
        let response = request.send().await?;
        let messages = response.json().await?;
        Ok(messages)
    }
    
    /// Send message to a session
    pub async fn send_to_session(
        &self,
        session_id: &str,
        message: &str,
    ) -> Result<(), reqwest::Error> {
        let client = reqwest::Client::new();
        let mut request = client
            .post(format!("{}/api/v1/sessions/{}/send", self.base_url, session_id))
            .json(&serde_json::json!({
                "content": message,
            }));
        
        if let Some(token) = &self.auth_token {
            request = request.header("Authorization", format!("Bearer {}", token));
        }
        
        let _response = request.send().await?;
        Ok(())
    }
    
    /// Search memory
    pub async fn search_memory(
        &self,
        query: &str,
        limit: Option<usize>,
    ) -> Result<Vec<serde_json::Value>, reqwest::Error> {
        let client = reqwest::Client::new();
        let mut request = client
            .get(format!("{}/api/v1/memory/search", self.base_url))
            .query(&[
                ("q", query),
                ("limit", &limit.unwrap_or(10).to_string()),
            ]);
        
        if let Some(token) = &self.auth_token {
            request = request.header("Authorization", format!("Bearer {}", token));
        }
        
        let response = request.send().await?;
        let results = response.json().await?;
        Ok(results)
    }
    
    /// Execute a skill
    pub async fn execute_skill(
        &self,
        skill_name: &str,
        params: serde_json::Value,
    ) -> Result<serde_json::Value, reqwest::Error> {
        let client = reqwest::Client::new();
        let mut request = client
            .post(format!("{}/api/v1/skills/execute", self.base_url))
            .json(&serde_json::json!({
                "skill": skill_name,
                "params": params,
            }));
        
        if let Some(token) = &self.auth_token {
            request = request.header("Authorization", format!("Bearer {}", token));
        }
        
        let response = request.send().await?;
        let result = response.json().await?;
        Ok(result)
    }
    
    /// Get agent heartbeat status
    pub async fn get_heartbeat(&self, agent_id: &str) -> Result<AgentHeartbeat, reqwest::Error> {
        let client = reqwest::Client::new();
        let mut request = client.get(format!("{}/api/v1/agents/{}/heartbeat", self.base_url, agent_id));
        
        if let Some(token) = &self.auth_token {
            request = request.header("Authorization", format!("Bearer {}", token));
        }
        
        let response = request.send().await?;
        let heartbeat = response.json().await?;
        Ok(heartbeat)
    }
}

/// Utility function to generate a session ID
pub fn generate_session_id() -> String {
    uuid::Uuid::new_v4().to_string()
}

/// Utility function to format agent messages
pub fn format_agent_message(content: &str, agent_name: &str) -> String {
    format!("[{}] {}", agent_name, content)
}
