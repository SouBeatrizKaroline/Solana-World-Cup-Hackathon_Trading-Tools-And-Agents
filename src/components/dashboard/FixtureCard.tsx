import { Fixture } from '@/lib/types'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ShieldCheck, Clock, CheckCircle2, Trophy } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FixtureCardProps {
  fixture: Fixture
  onLiquidate: (fixtureId: string) => void
}

const STATUS_CONFIG = {
  LIVE: { label: 'LIVE', className: 'bg-red-500/20 text-red-400 border-red-500/30' },
  UPCOMING: { label: 'UPCOMING', className: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
  FINISHED: { label: 'FINISHED', className: 'bg-success/20 text-success border-success/30' },
}

export function FixtureCard({ fixture, onLiquidate }: FixtureCardProps) {
  const statusCfg = STATUS_CONFIG[fixture.status]

  return (
    <Card className="glass-panel overflow-hidden transition-all hover:border-primary/30">
      <CardContent className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-muted-foreground">{fixture.matchId}</span>
          <Badge variant="outline" className={cn('font-mono text-xs border', statusCfg.className)}>
            {fixture.status === 'LIVE' && <Clock size={10} className="mr-1 animate-pulse" />}
            {fixture.status === 'FINISHED' && <CheckCircle2 size={10} className="mr-1" />}
            {fixture.status === 'UPCOMING' && <Clock size={10} className="mr-1" />}
            {statusCfg.label}
          </Badge>
        </div>

        <div className="flex items-center justify-between">
          <div className="text-center flex-1">
            <p className="font-semibold text-sm">{fixture.homeTeam}</p>
            {fixture.score !== undefined && (
              <p className="text-2xl font-bold font-mono text-primary">{fixture.score.home}</p>
            )}
          </div>
          <div className="px-2">
            <span className="text-xs text-muted-foreground font-mono">VS</span>
          </div>
          <div className="text-center flex-1">
            <p className="font-semibold text-sm">{fixture.awayTeam}</p>
            {fixture.score !== undefined && (
              <p className="text-2xl font-bold font-mono text-primary">{fixture.score.away}</p>
            )}
          </div>
        </div>

        {fixture.status === 'LIVE' && fixture.minute !== undefined && (
          <div className="text-center">
            <span className="text-xs font-mono text-red-400 animate-pulse">{fixture.minute}'</span>
          </div>
        )}

        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-md bg-white/5 p-2 text-center">
            <p className="text-xs text-muted-foreground">Home</p>
            <p className="font-mono font-bold text-sm">{fixture.homeOdds.toFixed(2)}</p>
          </div>
          <div className="rounded-md bg-white/5 p-2 text-center">
            <p className="text-xs text-muted-foreground">Draw</p>
            <p className="font-mono font-bold text-sm">{fixture.drawOdds.toFixed(2)}</p>
          </div>
          <div className="rounded-md bg-white/5 p-2 text-center">
            <p className="text-xs text-muted-foreground">Away</p>
            <p className="font-mono font-bold text-sm">{fixture.awayOdds.toFixed(2)}</p>
          </div>
        </div>

        {fixture.proofSignature ? (
          <div className="space-y-2">
            <div className="rounded-md bg-success/10 border border-success/20 p-2">
              <div className="flex items-center gap-1 mb-1">
                <ShieldCheck size={12} className="text-success" />
                <span className="text-xs font-mono text-success">Blockchain Proof</span>
              </div>
              <p className="text-xs font-mono text-muted-foreground truncate">
                {fixture.proofSignature.slice(0, 32)}...
              </p>
            </div>
            <div className="flex items-center justify-center gap-1 text-success">
              <Trophy size={14} />
              <span className="text-xs font-medium">Match Liquidated</span>
            </div>
          </div>
        ) : (
          <Button
            variant="outline"
            size="sm"
            className="w-full font-mono"
            onClick={() => onLiquidate(fixture.id)}
            disabled={fixture.status === 'FINISHED'}
          >
            <ShieldCheck size={14} className="mr-2" />
            Liquidate via Proof
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
