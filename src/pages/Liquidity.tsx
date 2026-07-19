import { useTxLine } from '@/contexts/txline-context'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Droplets } from 'lucide-react'

export default function Liquidity() {
  const { walletConnected } = useTxLine()

  const orderBookBids = [
    { price: 2.1, size: 4500, total: 4500 },
    { price: 2.08, size: 12000, total: 16500 },
    { price: 2.05, size: 34000, total: 50500 },
    { price: 2.0, size: 15000, total: 65500 },
  ]

  const orderBookAsks = [
    { price: 2.15, size: 3200, total: 3200 },
    { price: 2.18, size: 8900, total: 12100 },
    { price: 2.22, size: 21000, total: 33100 },
    { price: 2.25, size: 45000, total: 78100 },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Liquidity Pools</h2>
          <p className="text-muted-foreground">
            P2P order book visualization and Market Maker depth.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="glass-panel">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase flex items-center gap-2">
              <Droplets size={16} className="text-primary" /> Active Pool: LAL vs GSW (Moneyline)
            </CardTitle>
          </CardHeader>
          <CardContent>
            {!walletConnected ? (
              <div className="h-64 flex items-center justify-center text-muted-foreground font-mono">
                Connect wallet to view order book
              </div>
            ) : (
              <div className="font-mono text-sm relative">
                {/* Asks (Red) */}
                <Table>
                  <TableHeader>
                    <TableRow className="border-white/10 hover:bg-transparent">
                      <TableHead className="text-muted-foreground h-8">Price</TableHead>
                      <TableHead className="text-right text-muted-foreground h-8">
                        Size (USDC)
                      </TableHead>
                      <TableHead className="text-right text-muted-foreground h-8">Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[...orderBookAsks].reverse().map((row, i) => (
                      <TableRow key={i} className="border-0 hover:bg-white/5 relative group">
                        <TableCell className="text-destructive font-medium py-1.5">
                          {row.price.toFixed(2)}
                        </TableCell>
                        <TableCell className="text-right py-1.5">
                          {row.size.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right py-1.5">
                          {row.total.toLocaleString()}
                        </TableCell>
                        {/* Depth bar */}
                        <div
                          className="absolute right-0 top-0 bottom-0 bg-destructive/10 -z-10 group-hover:bg-destructive/20 transition-colors"
                          style={{ width: `${(row.total / 100000) * 100}%` }}
                        ></div>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

                <div className="py-2 text-center text-lg font-bold border-y border-white/10 my-2 tracking-wider">
                  2.12{' '}
                  <span className="text-xs text-muted-foreground font-normal ml-2">
                    Spread: 0.05
                  </span>
                </div>

                {/* Bids (Green) */}
                <Table>
                  <TableBody>
                    {orderBookBids.map((row, i) => (
                      <TableRow key={i} className="border-0 hover:bg-white/5 relative group">
                        <TableCell className="text-success font-medium py-1.5">
                          {row.price.toFixed(2)}
                        </TableCell>
                        <TableCell className="text-right py-1.5">
                          {row.size.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right py-1.5">
                          {row.total.toLocaleString()}
                        </TableCell>
                        {/* Depth bar */}
                        <div
                          className="absolute right-0 top-0 bottom-0 bg-success/10 -z-10 group-hover:bg-success/20 transition-colors"
                          style={{ width: `${(row.total / 100000) * 100}%` }}
                        ></div>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="glass-panel opacity-60">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase flex items-center gap-2">
              <Droplets size={16} /> Pool: BRA vs ARG (Over 2.5 Goals)
            </CardTitle>
          </CardHeader>
          <CardContent className="h-64 flex items-center justify-center">
            <p className="text-muted-foreground font-mono">Loading depth data...</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
