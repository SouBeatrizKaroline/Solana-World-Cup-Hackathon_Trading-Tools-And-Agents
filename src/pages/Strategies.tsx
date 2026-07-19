import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Slider } from '@/components/ui/slider'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Plus, Settings, AlertTriangle } from 'lucide-react'

export default function Strategies() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Strategies & Rules</h2>
          <p className="text-muted-foreground">Define operational boundaries for your agents.</p>
        </div>
        <Button className="shadow-glow">
          <Plus size={16} className="mr-2" /> New Strategy
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Global Risk Panel */}
        <Card className="glass-panel border-destructive/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="text-destructive" size={20} />
              Global Risk Parameters
            </CardTitle>
            <CardDescription>Hard limits applied across all active agents.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <div className="flex justify-between">
                <Label>Max Drawdown Limit</Label>
                <span className="font-mono text-sm">15%</span>
              </div>
              <Slider
                defaultValue={[15]}
                max={50}
                step={1}
                className="[&_[role=slider]]:bg-destructive"
              />
            </div>

            <div className="space-y-3">
              <div className="flex justify-between">
                <Label>Max Position Size per Match</Label>
                <span className="font-mono text-sm">$5,000</span>
              </div>
              <Slider defaultValue={[5000]} max={20000} step={500} />
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <div className="space-y-0.5">
                <Label>Auto-Kill Switch</Label>
                <p className="text-xs text-muted-foreground">
                  Stop all agents if latency exceeds 200ms
                </p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        {/* Specific Strategy List */}
        <Card className="glass-panel">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="text-primary" size={20} />
              Active Rule Sets
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: 'Arb Sniper Alpha', target: 'FlashBet', risk: 'High', active: true },
                {
                  name: 'Conservative Liquidity',
                  target: 'MarketMaker',
                  risk: 'Low',
                  active: true,
                },
                {
                  name: 'Weekend Premier League',
                  target: 'SharpDetector',
                  risk: 'Medium',
                  active: false,
                },
              ].map((strat, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 rounded-lg bg-black/20 border border-white/5"
                >
                  <div>
                    <p className="font-medium">{strat.name}</p>
                    <div className="flex gap-2 mt-1">
                      <Badge variant="secondary" className="text-[10px] uppercase font-mono">
                        {strat.target}
                      </Badge>
                      <Badge
                        variant="outline"
                        className={`text-[10px] uppercase font-mono border-0 ${strat.risk === 'High' ? 'bg-destructive/20 text-destructive' : strat.risk === 'Medium' ? 'bg-yellow-500/20 text-yellow-500' : 'bg-success/20 text-success'}`}
                      >
                        {strat.risk} Risk
                      </Badge>
                    </div>
                  </div>
                  <Switch checked={strat.active} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
