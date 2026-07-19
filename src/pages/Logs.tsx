import { useTxLine } from '@/contexts/txline-context'
import { Card, CardContent } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'

export default function Logs() {
  const { logs } = useTxLine()

  return (
    <div className="space-y-6 animate-fade-in h-full flex flex-col">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">System Logs</h2>
          <p className="text-muted-foreground">Historical ledger of all agent executions.</p>
        </div>
      </div>

      <Card className="glass-panel flex-1 overflow-hidden flex flex-col">
        <CardContent className="p-0 flex-1 overflow-auto">
          <Table>
            <TableHeader className="bg-black/40 sticky top-0 z-10 backdrop-blur-md">
              <TableRow className="border-white/10 hover:bg-transparent">
                <TableHead className="font-mono uppercase text-xs w-[180px]">Timestamp</TableHead>
                <TableHead className="font-mono uppercase text-xs">Agent</TableHead>
                <TableHead className="font-mono uppercase text-xs">Action</TableHead>
                <TableHead className="font-mono uppercase text-xs">Details</TableHead>
                <TableHead className="font-mono uppercase text-xs text-right">
                  Amount / PnL
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {logs.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="h-24 text-center text-muted-foreground font-mono"
                  >
                    No executions recorded in this session.
                  </TableCell>
                </TableRow>
              ) : (
                logs.map((log) => (
                  <TableRow
                    key={log.id}
                    className="border-white/5 hover:bg-white/5 font-mono text-xs"
                  >
                    <TableCell className="text-muted-foreground">
                      {new Date(log.timestamp).toISOString().replace('T', ' ').slice(0, -5)}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-white/5 border-white/10">
                        {log.agentName}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-primary">{log.action}</TableCell>
                    <TableCell className="text-muted-foreground max-w-[300px] truncate">
                      {log.details}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex flex-col">
                        <span>${log.amount.toLocaleString()}</span>
                        {log.pnl !== undefined && (
                          <span className={log.pnl >= 0 ? 'text-success' : 'text-destructive'}>
                            {log.pnl > 0 ? '+' : ''}
                            {log.pnl.toFixed(2)}
                          </span>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
