import { useTxLine } from '@/contexts/txline-context'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Badge } from '@/components/ui/badge'
import {
  Wallet,
  KeyRound,
  Radio,
  ShieldCheck,
  Server,
  AlertTriangle,
  CheckCircle2,
  Info,
  XCircle,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { AuditEntry } from '@/lib/types'

const CATEGORY_ICONS: Record<AuditEntry['category'], typeof Wallet> = {
  wallet: Wallet,
  auth: KeyRound,
  feed: Radio,
  oracle: ShieldCheck,
  system: Server,
}

const STATUS_STYLES: Record<AuditEntry['status'], string> = {
  success: 'text-success',
  error: 'text-destructive',
  warning: 'text-yellow-400',
  info: 'text-muted-foreground',
}

const STATUS_ICONS: Record<AuditEntry['status'], typeof Info> = {
  success: CheckCircle2,
  error: XCircle,
  warning: AlertTriangle,
  info: Info,
}

export function AuditStream() {
  const { auditEntries } = useTxLine()

  return (
    <Card className="glass-panel flex flex-col h-full">
      <CardHeader>
        <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider flex justify-between items-center">
          HTTP Audit Stream
          <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 p-0">
        <ScrollArea className="h-[300px] px-6 pb-6">
          <div className="space-y-3">
            {auditEntries.length === 0 ? (
              <div className="text-center text-sm text-muted-foreground py-8 font-mono">
                Waiting for events...
              </div>
            ) : (
              auditEntries.map((entry) => {
                const CategoryIcon = CATEGORY_ICONS[entry.category]
                const StatusIcon = STATUS_ICONS[entry.status]
                return (
                  <div
                    key={entry.id}
                    className="flex gap-3 border-b border-white/5 pb-3 last:border-0"
                  >
                    <div className="mt-0.5 shrink-0">
                      <CategoryIcon size={14} className="text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <Badge
                          variant="outline"
                          className="font-mono text-xs bg-white/5 border-white/10 uppercase"
                        >
                          {entry.category}
                        </Badge>
                        <span className="text-xs text-muted-foreground font-mono shrink-0">
                          {new Date(entry.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                      <p
                        className={cn(
                          'text-xs mt-1 flex items-center gap-1 break-words',
                          STATUS_STYLES[entry.status],
                        )}
                      >
                        <StatusIcon size={10} className="shrink-0" />
                        {entry.message}
                      </p>
                      {entry.details && (
                        <p className="text-xs text-muted-foreground/50 font-mono truncate mt-0.5">
                          {entry.details}
                        </p>
                      )}
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
