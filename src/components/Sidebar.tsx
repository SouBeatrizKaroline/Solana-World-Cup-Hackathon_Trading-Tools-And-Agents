import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Bot,
  Activity,
  Sliders,
  Droplets,
  LineChart,
  FileText,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Bot, label: 'Agents Marketplace', path: '/agents' },
  { icon: Activity, label: 'TxLINE Monitor', path: '/monitor' },
  { icon: Sliders, label: 'Strategies', path: '/strategies' },
  { icon: Droplets, label: 'Liquidity Pools', path: '/liquidity' },
  { icon: LineChart, label: 'Analytics', path: '/analytics' },
  { icon: FileText, label: 'Activity Logs', path: '/logs' },
]

export function Sidebar() {
  const location = useLocation()

  return (
    <aside className="w-64 border-r border-white/10 bg-card/30 backdrop-blur-md hidden md:flex flex-col">
      <div className="flex-1 overflow-y-auto py-6 px-4">
        <nav className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.path
            const Icon = item.icon
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary/10 text-primary border border-primary/20 shadow-[0_0_15px_rgba(56,189,248,0.1)]'
                    : 'text-muted-foreground hover:bg-white/5 hover:text-foreground',
                )}
              >
                <Icon
                  size={18}
                  className={cn(isActive ? 'text-primary' : 'text-muted-foreground')}
                />
                {item.label}
              </Link>
            )
          })}
        </nav>
      </div>
      <div className="p-4 border-t border-white/10">
        <div className="rounded-lg bg-white/5 p-4 text-xs text-muted-foreground">
          <p className="font-mono mb-2">NETWORK STATUS</p>
          <div className="flex justify-between items-center">
            <span>Solana Mainnet</span>
            <span className="w-2 h-2 rounded-full bg-success"></span>
          </div>
          <div className="flex justify-between items-center mt-1">
            <span>TxLINE Oracle</span>
            <span className="w-2 h-2 rounded-full bg-success"></span>
          </div>
        </div>
      </div>
    </aside>
  )
}
