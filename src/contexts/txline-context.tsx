import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react'
import {
  Agent,
  AuditEntry,
  AuthState,
  ChartDataPoint,
  ExecutionLog,
  Fixture,
  SystemMetrics,
  TxLineEvent,
} from '@/lib/types'
import {
  INITIAL_AGENTS,
  INITIAL_CHART_DATA,
  INITIAL_METRICS,
  FALLBACK_FIXTURES,
  generateMockEvent,
} from '@/lib/mock-data'
import { TxLineService } from '@/lib/txline-service'
import { toast } from '@/components/ui/use-toast'

declare global {
  interface Window {
    solana?: {
      isPhantom?: boolean
      connect: () => Promise<{ publicKey: { toString(): string } }>
      disconnect: () => Promise<void>
    }
  }
}

interface TxLineContextType {
  agents: Agent[]
  metrics: SystemMetrics
  events: TxLineEvent[]
  logs: ExecutionLog[]
  chartData: ChartDataPoint[]
  toggleAgent: (id: string) => void
  walletConnected: boolean
  walletAddress: string | null
  authState: AuthState
  apiToken: string | null
  fixtures: Fixture[]
  auditEntries: AuditEntry[]
  isUsingFallback: boolean
  connectWallet: () => Promise<void>
  disconnectWallet: () => Promise<void>
  liquidateFixture: (fixtureId: string) => Promise<void>
}

const TxLineContext = createContext<TxLineContextType | undefined>(undefined)

export const TxLineProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [agents, setAgents] = useState<Agent[]>(INITIAL_AGENTS)
  const [metrics, setMetrics] = useState<SystemMetrics>(INITIAL_METRICS)
  const [events, setEvents] = useState<TxLineEvent[]>([])
  const [logs, setLogs] = useState<ExecutionLog[]>([])
  const [chartData] = useState<ChartDataPoint[]>(INITIAL_CHART_DATA)
  const [walletConnected, setWalletConnected] = useState(false)
  const [walletAddress, setWalletAddress] = useState<string | null>(null)
  const [authState, setAuthState] = useState<AuthState>('disconnected')
  const [apiToken, setApiToken] = useState<string | null>(null)
  const [fixtures, setFixtures] = useState<Fixture[]>([])
  const [auditEntries, setAuditEntries] = useState<AuditEntry[]>([])
  const [isUsingFallback, setIsUsingFallback] = useState(false)
  const serviceRef = useRef(new TxLineService())

  const addAudit = useCallback(
    (
      category: AuditEntry['category'],
      message: string,
      status: AuditEntry['status'],
      details?: string,
    ) => {
      const entry: AuditEntry = {
        id: Math.random().toString(36).substring(7),
        timestamp: Date.now(),
        category,
        message,
        status,
        details,
      }
      setAuditEntries((prev) => [entry, ...prev].slice(0, 100))
    },
    [],
  )

  const toggleAgent = useCallback((id: string) => {
    setAgents((prev) =>
      prev.map((a) => {
        if (a.id === id) {
          const isActive = !a.isActive
          return { ...a, isActive, status: isActive ? 'Idle' : 'Stopped' }
        }
        return a
      }),
    )
  }, [])

  const connectWallet = useCallback(async () => {
    setAuthState('connecting')
    addAudit('wallet', 'Initiating Solana wallet connection...', 'info')

    let address = '7A2kF9F2Bx'

    try {
      const provider = window.solana
      if (!provider?.isPhantom) {
        addAudit('wallet', 'Phantom not detected. Using simulation mode.', 'warning')
      } else {
        const response = await provider.connect()
        address = response.publicKey.toString()
        addAudit(
          'wallet',
          `Wallet connected: ${address.slice(0, 6)}...${address.slice(-4)}`,
          'success',
        )
      }
      setWalletAddress(address)

      setAuthState('authenticating')
      addAudit('auth', 'TxLINE Handshake: POST /auth/guest/start', 'info')

      const service = serviceRef.current
      let usingFallback = false

      const startResult = await service.guestStart()

      if (!startResult.success) {
        usingFallback = true
        setIsUsingFallback(true)
        if (startResult.isTimeout) {
          addAudit(
            'auth',
            'Connection Timeout: TxLINE API did not respond. Activating Simulation Mode.',
            'warning',
          )
        } else if (startResult.isNetworkError) {
          addAudit(
            'auth',
            `Network Error: ${startResult.error}. Activating Simulation Mode.`,
            'warning',
          )
        } else {
          addAudit(
            'auth',
            `Authentication failed: ${startResult.error}. Activating Simulation Mode.`,
            'warning',
          )
        }
        toast({
          title: 'Simulation Mode Activated',
          description: 'TxLINE API unavailable. Using simulated data.',
          variant: 'destructive',
        })
      } else {
        const sessionToken = startResult.data!
        addAudit('auth', `Session token received: ${sessionToken.slice(0, 8)}...`, 'success')

        addAudit('auth', 'Activating token: POST /token/activate (WORLD_CUP_2026, devnet)', 'info')
        const activateResult = await service.activateToken(sessionToken, address)

        if (!activateResult.success) {
          usingFallback = true
          setIsUsingFallback(true)
          addAudit(
            'auth',
            'Connection failed. Entering Simulation Mode for preview.',
            'warning',
            `POST https://txline-dev.txodds.com/token/activate — ${activateResult.error}`,
          )
          if (activateResult.isTimeout) {
            addAudit(
              'auth',
              'Connection Timeout during token activation. Activating Simulation Mode.',
              'warning',
            )
          } else if (activateResult.isNetworkError) {
            addAudit(
              'auth',
              `Connection Error: /token/activate unavailable (CORS or network). Activating Simulation Mode.`,
              'warning',
              activateResult.error,
            )
          } else {
            addAudit(
              'auth',
              `Token activation failed: ${activateResult.error}. Activating Simulation Mode.`,
              'warning',
              activateResult.error,
            )
          }
          toast({
            title: 'Simulation Mode Activated',
            description: 'Token activation failed. Using simulated data.',
            variant: 'destructive',
          })
        } else {
          setApiToken(activateResult.data!)
          addAudit(
            'auth',
            `X-Api-Token activated: ${activateResult.data!.slice(0, 8)}...`,
            'success',
          )
          toast({ title: 'TxLINE API Activated', description: 'Token authenticated successfully.' })
        }
      }

      setAuthState('connected')
      setWalletConnected(true)

      addAudit('feed', 'Syncing feed: GET /fixtures/live', 'info')
      if (!usingFallback) {
        const fixturesResult = await service.getLiveFixtures()
        if (fixturesResult.success && fixturesResult.data) {
          setFixtures(fixturesResult.data)
          addAudit('feed', `${fixturesResult.data.length} fixtures loaded via API`, 'success')
        } else {
          setFixtures(FALLBACK_FIXTURES)
          setIsUsingFallback(true)
          if (fixturesResult.isTimeout) {
            addAudit('feed', 'Connection Timeout on feed. Using getFallbackFixtures()', 'warning')
          } else {
            addAudit(
              'feed',
              `Feed API failed: ${fixturesResult.error}. Using getFallbackFixtures()`,
              'warning',
            )
          }
        }
      } else {
        setFixtures(FALLBACK_FIXTURES)
        addAudit('feed', 'Simulation Mode: using getFallbackFixtures()', 'info')
      }
    } catch (err) {
      setAuthState('error')
      addAudit('wallet', 'Wallet connection error', 'error', String(err))
      toast({ title: 'Error', description: 'Failed to connect wallet.', variant: 'destructive' })
    }
  }, [addAudit])

  const disconnectWallet = useCallback(async () => {
    try {
      if (window.solana?.isPhantom) await window.solana.disconnect()
    } catch {
      // ignore
    }
    addAudit('wallet', 'Wallet disconnected', 'info')
    setWalletConnected(false)
    setWalletAddress(null)
    setAuthState('disconnected')
    setApiToken(null)
    setFixtures([])
    setIsUsingFallback(false)
  }, [addAudit])

  const liquidateFixture = useCallback(
    async (fixtureId: string) => {
      const fixture = fixtures.find((f) => f.id === fixtureId)
      if (!fixture) return

      addAudit('oracle', `Requesting proof: GET /proofs/validation?fixtureId=${fixtureId}`, 'info')

      const service = serviceRef.current
      const proofResult = await service.getValidationProof(fixtureId)

      if (proofResult.success && proofResult.data) {
        const proof = proofResult.data
        addAudit(
          'oracle',
          `Proof received! Signature: ${proof.solanaSignature.slice(0, 16)}...`,
          'success',
        )

        setFixtures((prev) =>
          prev.map((f) =>
            f.id === fixtureId
              ? { ...f, status: 'FINISHED' as const, proofSignature: proof.solanaSignature }
              : f,
          ),
        )
        toast({
          title: 'Match Liquidated via Proof',
          description: `Signature: ${proof.solanaSignature.slice(0, 20)}...`,
        })
      } else {
        const errorMsg = proofResult.isTimeout
          ? 'Connection Timeout'
          : proofResult.error || 'API indisponível'
        addAudit(
          'oracle',
          `Proof API unavailable: ${errorMsg}. Generating local proof (fallback).`,
          'warning',
        )

        const mockSig = Array.from(
          { length: 64 },
          () => '0123456789abcdef'[Math.floor(Math.random() * 16)],
        ).join('')

        setFixtures((prev) =>
          prev.map((f) =>
            f.id === fixtureId ? { ...f, status: 'FINISHED' as const, proofSignature: mockSig } : f,
          ),
        )
        toast({
          title: 'Match Liquidated (Mock Proof)',
          description: `Signature: ${mockSig.slice(0, 20)}...`,
        })
      }
    },
    [fixtures, addAudit],
  )

  useEffect(() => {
    const activeCount = agents.filter((a) => a.isActive).length
    setMetrics((prev) => ({
      ...prev,
      activeAgents: activeCount,
      riskExposure: activeCount > 3 ? 'High' : activeCount > 1 ? 'Medium' : 'Low',
    }))
  }, [agents])

  useEffect(() => {
    if (!walletConnected) return

    const interval = setInterval(() => {
      const newEvent = generateMockEvent()
      setEvents((prev) => [newEvent, ...prev].slice(0, 50))
      setMetrics((prev) => ({ ...prev, latency: Math.floor(Math.random() * 20) + 5 }))

      const activeAgents = agents.filter((a) => a.isActive)
      if (activeAgents.length > 0 && Math.random() > 0.6) {
        const actingAgent = activeAgents[Math.floor(Math.random() * activeAgents.length)]
        setAgents((prev) =>
          prev.map((a) => (a.id === actingAgent.id ? { ...a, status: 'Executing' } : a)),
        )
        setTimeout(() => {
          setAgents((prev) =>
            prev.map((a) => (a.id === actingAgent.id && a.isActive ? { ...a, status: 'Idle' } : a)),
          )
        }, 1000)

        const amount = Math.floor(Math.random() * 5000) + 100
        const pnl =
          Math.random() > 0.3 ? amount * (Math.random() * 0.1) : -(amount * (Math.random() * 0.05))
        const actionText =
          actingAgent.type === 'MarketMaker'
            ? 'Provided Liquidity'
            : actingAgent.type === 'RiskManager'
              ? 'Hedged Position'
              : 'Executed Trade'

        setLogs((prev) =>
          [
            {
              id: Math.random().toString(36).substring(7),
              timestamp: Date.now(),
              agentId: actingAgent.id,
              agentName: actingAgent.name,
              action: actionText,
              details: `Match: ${newEvent.match} | Event: ${newEvent.type}`,
              amount,
              pnl,
            },
            ...prev,
          ].slice(0, 100),
        )

        setMetrics((prev) => ({
          ...prev,
          tvl: prev.tvl + pnl,
          roi: prev.roi + (pnl / prev.tvl) * 100,
        }))
        toast({
          title: `[${actingAgent.name}] Action Executed`,
          description: `${actionText} for ${amount} USDC on ${newEvent.match}`,
          variant: pnl > 0 ? 'default' : 'destructive',
        })
      }
    }, 2000)
    return () => clearInterval(interval)
  }, [agents, walletConnected])

  useEffect(() => {
    if (!walletConnected || fixtures.length === 0) return
    const interval = setInterval(() => {
      setFixtures((prev) =>
        prev.map((f) =>
          f.status === 'LIVE'
            ? {
                ...f,
                homeOdds: Math.max(1.01, f.homeOdds + (Math.random() - 0.5) * 0.05),
                drawOdds: Math.max(1.01, f.drawOdds + (Math.random() - 0.5) * 0.05),
                awayOdds: Math.max(1.01, f.awayOdds + (Math.random() - 0.5) * 0.05),
                minute: Math.min(90, (f.minute || 0) + 1),
              }
            : f,
        ),
      )
      if (Math.random() > 0.7) addAudit('feed', 'Feed synced: odds updated', 'info')
    }, 3000)
    return () => clearInterval(interval)
  }, [walletConnected, fixtures.length, addAudit])

  return (
    <TxLineContext.Provider
      value={{
        agents,
        metrics,
        events,
        logs,
        chartData,
        toggleAgent,
        walletConnected,
        walletAddress,
        authState,
        apiToken,
        fixtures,
        auditEntries,
        isUsingFallback,
        connectWallet,
        disconnectWallet,
        liquidateFixture,
      }}
    >
      {children}
    </TxLineContext.Provider>
  )
}

export const useTxLine = () => {
  const context = useContext(TxLineContext)
  if (!context) throw new Error('useTxLine must be used within TxLineProvider')
  return context
}
