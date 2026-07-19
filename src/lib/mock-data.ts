import { Agent, ChartDataPoint, ExecutionLog, Fixture, SystemMetrics, TxLineEvent } from './types'

export const INITIAL_AGENTS: Agent[] = [
  {
    id: 'a1',
    name: 'FlashBet Agent',
    type: 'FlashBet',
    description: 'Detects and acts on rapid odd shifts in micro-seconds.',
    status: 'Stopped',
    isActive: false,
    stats: { roi: '+14.2%', accuracy: '68%', uptime: '99.9%', executions: 1204 },
  },
  {
    id: 'a2',
    name: 'Market Maker',
    type: 'MarketMaker',
    description: 'Provides liquidity to P2P order books when spreads widen.',
    status: 'Stopped',
    isActive: false,
    stats: { liquidityProvided: '$450k', uptime: '99.9%', executions: 5430 },
  },
  {
    id: 'a3',
    name: 'Risk Manager',
    type: 'RiskManager',
    description: 'Automatically hedges positions to maintain target exposure limits.',
    status: 'Stopped',
    isActive: false,
    stats: { hedgeRatio: '42%', uptime: '100%', executions: 312 },
  },
  {
    id: 'a4',
    name: 'Sharp Detector',
    type: 'SharpDetector',
    description: 'Monitors anomalous volume patterns indicating smart money movement.',
    status: 'Stopped',
    isActive: false,
    stats: { confidence: 'High', uptime: '99.9%', executions: 89 },
  },
  {
    id: 'a5',
    name: 'Performance Aggregator',
    type: 'Performance',
    description: 'Analyzes combined strategies and rebalances allocated capital.',
    status: 'Stopped',
    isActive: false,
    stats: { roi: '+8.7%', accuracy: 'N/A', uptime: '99.9%', executions: 12 },
  },
]

export const INITIAL_METRICS: SystemMetrics = {
  tvl: 1245000,
  roi: 12.4,
  activeAgents: 0,
  latency: 12,
  riskExposure: 'Low',
}

export const INITIAL_CHART_DATA: ChartDataPoint[] = Array.from({ length: 24 }).map((_, i) => ({
  time: `${i}:00`,
  profit: 10000 + Math.random() * 5000 + i * 200,
  volume: 50000 + Math.random() * 20000,
}))

const MATCHES = ['BRA vs ARG', 'ENG vs FRA', 'RMA vs FCB', 'LAL vs GSW', 'MIA vs BOS']
const EVENT_TYPES = ['odds_shift', 'goal', 'volume_spike', 'card', 'corner']

export const generateMockEvent = (): TxLineEvent => {
  const type = EVENT_TYPES[Math.floor(Math.random() * EVENT_TYPES.length)] as any
  const match = MATCHES[Math.floor(Math.random() * MATCHES.length)]
  const data =
    type === 'odds_shift'
      ? {
          oldOdds: (1 + Math.random()).toFixed(2),
          newOdds: (1 + Math.random()).toFixed(2),
          market: '1X2',
        }
      : { player: 'Player ' + Math.floor(Math.random() * 10), severity: 'High' }

  const payload = {
    event: type,
    match,
    timestamp: Date.now(),
    payload: data,
    source: 'TxLINE_Oracle_Mainnet',
  }

  return {
    id: Math.random().toString(36).substring(7),
    timestamp: Date.now(),
    type,
    match,
    data,
    rawJson: JSON.stringify(payload, null, 2),
  }
}

export const FALLBACK_FIXTURES: Fixture[] = [
  {
    id: 'f1',
    matchId: '#202601',
    homeTeam: 'Brazil',
    awayTeam: 'Argentina',
    homeOdds: 2.15,
    drawOdds: 3.3,
    awayOdds: 3.05,
    status: 'LIVE',
    minute: 67,
    score: { home: 1, away: 0 },
  },
  {
    id: 'f2',
    matchId: '#202602',
    homeTeam: 'England',
    awayTeam: 'France',
    homeOdds: 2.5,
    drawOdds: 3.1,
    awayOdds: 2.8,
    status: 'LIVE',
    minute: 34,
    score: { home: 0, away: 0 },
  },
  {
    id: 'f3',
    matchId: '#202603',
    homeTeam: 'Spain',
    awayTeam: 'Germany',
    homeOdds: 2.05,
    drawOdds: 3.4,
    awayOdds: 3.5,
    status: 'UPCOMING',
  },
  {
    id: 'f4',
    matchId: '#202604',
    homeTeam: 'USA',
    awayTeam: 'Mexico',
    homeOdds: 2.7,
    drawOdds: 3.2,
    awayOdds: 2.6,
    status: 'LIVE',
    minute: 78,
    score: { home: 2, away: 1 },
  },
  {
    id: 'f5',
    matchId: '#202605',
    homeTeam: 'Portugal',
    awayTeam: 'Netherlands',
    homeOdds: 2.3,
    drawOdds: 3.25,
    awayOdds: 3.0,
    status: 'UPCOMING',
  },
  {
    id: 'f6',
    matchId: '#202606',
    homeTeam: 'Japan',
    awayTeam: 'South Korea',
    homeOdds: 1.9,
    drawOdds: 3.5,
    awayOdds: 4.0,
    status: 'FINISHED',
    score: { home: 3, away: 1 },
  },
]
