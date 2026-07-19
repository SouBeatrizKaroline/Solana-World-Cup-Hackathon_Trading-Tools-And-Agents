import { useTxLine } from '@/contexts/txline-context'
import { Button } from '@/components/ui/button'
import { Activity, Wallet, Cpu, Zap, Loader2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

export function Header() {
  const { metrics, walletConnected, authState, connectWallet, disconnectWallet, isUsingFallback } =
    useTxLine()

  const isBusy = authState === 'connecting' || authState === 'authenticating'

  const getButtonText = () => {
    if (isBusy) return 'Connecting...'
    if (walletConnected) return '⚡ Connected to TxLINE'
    return 'Connect Solana & Activate API'
  }

  const handleButtonClick = () => {
    if (walletConnected) disconnectWallet()
    else connectWallet()
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-background/80 backdrop-blur-lg">
      <div className="flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 text-primary">
            <Cpu size={20} />
          </div>
          <h1 className="text-xl font-bold tracking-tight glow-text-primary">GoalAgent AI</h1>
          <div className="ml-4 flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              {walletConnected && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75"></span>
              )}
              <span
                className={`relative inline-flex h-3 w-3 rounded-full ${walletConnected ? 'bg-success' : 'bg-muted-foreground'}`}
              ></span>
            </span>
            <span className="text-xs text-muted-foreground uppercase tracking-wider font-mono">
              {walletConnected
                ? isUsingFallback
                  ? 'Simulation Mode'
                  : 'Live Feed Connected'
                : 'Disconnected'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {walletConnected && (
            <>
              <Badge
                variant="outline"
                className="font-mono bg-card border-white/10 text-muted-foreground"
              >
                <Activity size={12} className="mr-2 text-primary" />
                TxLINE: {metrics.latency}ms
              </Badge>
              <Badge
                variant="outline"
                className="font-mono bg-card border-white/10 text-muted-foreground"
              >
                <Cpu size={12} className="mr-2 text-primary" />
                Agents: {metrics.activeAgents}/5
              </Badge>
            </>
          )}
          <Button
            variant={walletConnected ? 'secondary' : 'default'}
            onClick={handleButtonClick}
            disabled={isBusy}
            className="font-mono shadow-glow"
          >
            {isBusy && <Loader2 size={16} className="mr-2 animate-spin" />}
            {walletConnected && !isBusy && <Zap size={16} className="mr-2" />}
            {!walletConnected && !isBusy && <Wallet size={16} className="mr-2" />}
            {getButtonText()}
          </Button>
        </div>
      </div>
    </header>
  )
}
