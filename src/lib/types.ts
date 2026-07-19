export type AgentStatus = 'Idle' | 'Analyzing' | 'Executing' | 'Stopped'

export interface Agent {
  id: string
  name: string
  description: string
  status: AgentStatus
  isActive: boolean
  type: 'FlashBet' | 'MarketMaker' | 'RiskManager' | 'SharpDetector' | 'Performance'
  stats: {
    roi?: string
    accuracy?: string
    uptime: string
    executions: number
    confidence?: string
    hedgeRatio?: string
    liquidityProvided?: string
  }
}

export interface TxLineEvent {
  id: string
  timestamp: number
  type: 'odds_shift' | 'goal' | 'corner' | 'card' | 'volume_spike'
  match: string
  data: any
  rawJson: string
}

export interface ExecutionLog {
  id: string
  timestamp: number
  agentId: string
  agentName: string
  action: string
  details: string
  amount: number
  pnl?: number
}

export interface SystemMetrics {
  tvl: number
  roi: number
  activeAgents: number
  latency: number
  riskExposure: 'Low' | 'Medium' | 'High'
}

export interface ChartDataPoint {
  time: string
  profit: number
  volume: number
}

export interface Fixture {
  id: string
  matchId: string
  homeTeam: string
  awayTeam: string
  homeOdds: number
  drawOdds: number
  awayOdds: number
  status: 'UPCOMING' | 'LIVE' | 'FINISHED'
  minute?: number
  score?: { home: number; away: number }
  proofSignature?: string
}

export interface ValidationProof {
  fixtureId: string
  solanaSignature: string
  validatedAt: number
  result: { home: number; away: number }
  blockHeight: number
}

export interface AuditEntry {
  id: string
  timestamp: number
  category: 'wallet' | 'auth' | 'feed' | 'oracle' | 'system'
  message: string
  status: 'success' | 'error' | 'warning' | 'info'
  details?: string
}

export type AuthState = 'disconnected' | 'connecting' | 'authenticating' | 'connected' | 'error'
