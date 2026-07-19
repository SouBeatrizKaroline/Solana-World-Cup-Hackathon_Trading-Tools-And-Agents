import { useTxLine } from '@/contexts/txline-context'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Terminal, Database } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

export default function Monitor() {
  const { events, walletConnected } = useTxLine()

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col space-y-4 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">TxLINE Monitor</h2>
        <p className="text-muted-foreground">Real-time unadulterated sports oracle feed.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1 overflow-hidden">
        {/* Raw Terminal Feed */}
        <Card className="glass-panel lg:col-span-2 flex flex-col overflow-hidden">
          <CardHeader className="py-3 border-b border-white/10 bg-black/40">
            <CardTitle className="text-sm font-medium flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal size={16} className="text-primary" />
                RAW ORACLE STREAM
              </div>
              <Badge
                variant="outline"
                className="font-mono bg-success/10 text-success border-success/20"
              >
                CONNECTED
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 p-0 bg-[#0a0a0a] overflow-hidden">
            {!walletConnected ? (
              <div className="h-full flex items-center justify-center font-mono text-muted-foreground">
                Waiting for connection...
              </div>
            ) : (
              <ScrollArea className="h-full w-full p-4 font-mono text-xs">
                <div className="space-y-1">
                  {events.map((ev, i) => (
                    <div
                      key={ev.id}
                      className={`flex gap-4 hover:bg-white/5 p-1 rounded transition-colors ${i === 0 ? 'text-primary animate-pulse' : 'text-slate-400'}`}
                    >
                      <span className="text-slate-600 shrink-0">
                        [{new Date(ev.timestamp).toISOString().split('T')[1].slice(0, -1)}]
                      </span>
                      <span className="text-accent shrink-0 w-24">[{ev.type.toUpperCase()}]</span>
                      <span className="text-white shrink-0 w-32">{ev.match}</span>
                      <span className="truncate text-slate-500">{JSON.stringify(ev.data)}</span>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            )}
          </CardContent>
        </Card>

        {/* JSON Inspector */}
        <Card className="glass-panel flex flex-col overflow-hidden">
          <CardHeader className="py-3 border-b border-white/10 bg-black/40">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Database size={16} className="text-accent" />
              LATEST PAYLOAD
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 p-0 bg-[#0a0a0a]">
            <ScrollArea className="h-full w-full p-4">
              {events[0] ? (
                <pre className="font-mono text-xs text-green-400 whitespace-pre-wrap break-all">
                  {events[0].rawJson}
                </pre>
              ) : (
                <div className="font-mono text-xs text-muted-foreground">No payload received.</div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
