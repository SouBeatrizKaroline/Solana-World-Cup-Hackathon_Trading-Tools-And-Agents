import { useTxLine } from '@/contexts/txline-context'
import { StatCard } from '@/components/dashboard/StatCard'
import { FixtureCard } from '@/components/dashboard/FixtureCard'
import { AuditStream } from '@/components/dashboard/AuditStream'
import { TrendingUp, DollarSign, Cpu, ShieldAlert, Activity, AlertTriangle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export default function Index() {
  const {
    metrics,
    chartData,
    logs,
    walletConnected,
    fixtures,
    liquidateFixture,
    isUsingFallback,
    connectWallet,
    authState,
  } = useTxLine()

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(val)

  const isBusy = authState === 'connecting' || authState === 'authenticating'

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight">Terminal Overview</h2>
        {isUsingFallback && walletConnected && (
          <Badge
            variant="outline"
            className="font-mono border-yellow-500/30 bg-yellow-500/10 text-yellow-400"
          >
            <AlertTriangle size={12} className="mr-2" />
            Simulation Mode Active
          </Badge>
        )}
      </div>

      {!walletConnected ? (
        <Card className="glass-panel border-dashed border-muted-foreground/30 py-12">
          <CardContent className="flex flex-col items-center justify-center text-center space-y-4">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Activity className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Sistema Offline</h3>
              <p className="text-sm text-muted-foreground max-w-sm mt-1">
                Connect your Solana wallet to initiate the TxLINE handshake and access the World Cup
                2026 feed.
              </p>
            </div>
            <Button
              onClick={() => connectWallet()}
              disabled={isBusy}
              className="font-mono shadow-glow"
            >
              {isBusy ? 'Connecting...' : 'Connect Solana & Activate API'}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Net ROI"
              value={`${metrics.roi.toFixed(2)}%`}
              subtitle="+2.4% (24h)"
              trend="up"
              icon={<TrendingUp size={20} />}
              className="border-t-2 border-t-success"
            />
            <StatCard
              title="Total Value Locked"
              value={formatCurrency(metrics.tvl)}
              icon={<DollarSign size={20} />}
            />
            <StatCard
              title="Active Agents"
              value={`${metrics.activeAgents}/5`}
              icon={<Cpu size={20} />}
              className={metrics.activeAgents > 0 ? 'border-t-2 border-t-primary' : ''}
            />
            <StatCard
              title="Market Exposure"
              value={metrics.riskExposure}
              icon={<ShieldAlert size={20} />}
              className={
                metrics.riskExposure === 'High'
                  ? 'border-t-2 border-t-destructive text-destructive'
                  : ''
              }
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Live Fixtures — World Cup 2026</h3>
              <Badge
                variant="outline"
                className="font-mono bg-card border-white/10 text-muted-foreground"
              >
                {fixtures.length} fixtures
              </Badge>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {fixtures.map((fixture) => (
                <FixtureCard key={fixture.id} fixture={fixture} onLiquidate={liquidateFixture} />
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-7">
            <Card className="glass-panel md:col-span-4 lg:col-span-5">
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                  Performance Graph
                </CardTitle>
              </CardHeader>
              <CardContent className="pl-2">
                <ChartContainer
                  config={{
                    profit: { label: 'Cumulative Profit', color: 'hsl(var(--primary))' },
                  }}
                  className="h-[300px] w-full"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="var(--color-profit)" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="var(--color-profit)" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis
                        dataKey="time"
                        stroke="hsl(var(--muted-foreground))"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                      />
                      <YAxis
                        stroke="hsl(var(--muted-foreground))"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(value) => `$${value / 1000}k`}
                      />
                      <Tooltip content={<ChartTooltipContent />} />
                      <Area
                        type="monotone"
                        dataKey="profit"
                        stroke="var(--color-profit)"
                        strokeWidth={2}
                        fillOpacity={1}
                        fill="url(#colorProfit)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            <div className="md:col-span-3 lg:col-span-2">
              <AuditStream />
            </div>
          </div>
        </>
      )}
    </div>
  )
}
