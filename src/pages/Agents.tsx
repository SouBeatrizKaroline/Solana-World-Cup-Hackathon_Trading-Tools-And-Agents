import { useTxLine } from '@/contexts/txline-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { Activity, Zap, Shield, Eye, BarChart, Settings2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Agents() {
  const { agents, toggleAgent, walletConnected } = useTxLine()

  const getAgentIcon = (type: string) => {
    switch (type) {
      case 'FlashBet':
        return <Zap className="text-yellow-400" size={24} />
      case 'MarketMaker':
        return <Activity className="text-primary" size={24} />
      case 'RiskManager':
        return <Shield className="text-success" size={24} />
      case 'SharpDetector':
        return <Eye className="text-purple-400" size={24} />
      case 'Performance':
        return <BarChart className="text-accent" size={24} />
      default:
        return <Settings2 size={24} />
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Agents Marketplace</h2>
          <p className="text-muted-foreground">
            Deploy and manage your autonomous sports trading bots.
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {agents.map((agent) => (
          <Card
            key={agent.id}
            className={`glass-panel transition-all duration-300 ${agent.isActive ? 'border-primary/50 shadow-[0_0_20px_rgba(56,189,248,0.15)]' : 'opacity-80 hover:opacity-100'}`}
          >
            <CardHeader className="flex flex-row items-start justify-between pb-2">
              <div className="flex gap-4">
                <div
                  className={`p-3 rounded-lg bg-background/50 border border-white/10 ${agent.isActive ? 'animate-pulse-glow' : ''}`}
                >
                  {getAgentIcon(agent.type)}
                </div>
                <div>
                  <CardTitle className="text-lg">{agent.name}</CardTitle>
                  <CardDescription className="mt-1 line-clamp-2 min-h-[40px] text-xs leading-relaxed">
                    {agent.description}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="mt-4 rounded-md bg-black/40 p-3 flex justify-between items-center mb-6 border border-white/5">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">Status:</span>
                  <Badge
                    variant="outline"
                    className={`font-mono ${agent.status === 'Executing' ? 'text-primary border-primary animate-pulse' : agent.isActive ? 'text-success border-success' : 'text-muted-foreground'}`}
                  >
                    {agent.status}
                  </Badge>
                </div>
                <Switch
                  checked={agent.isActive}
                  onCheckedChange={() => toggleAgent(agent.id)}
                  disabled={!walletConnected}
                />
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                {Object.entries(agent.stats).map(([key, value]) => (
                  <div key={key}>
                    <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </p>
                    <p className="font-mono font-medium">{value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <Button
                  variant="secondary"
                  className="w-full bg-white/5 hover:bg-white/10 border border-white/10"
                >
                  <Settings2 size={16} className="mr-2" />
                  Configure Rules
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
