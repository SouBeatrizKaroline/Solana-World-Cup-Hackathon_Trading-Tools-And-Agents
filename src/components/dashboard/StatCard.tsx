import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { ReactNode } from 'react'

interface StatCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon: ReactNode
  trend?: 'up' | 'down' | 'neutral'
  className?: string
}

export function StatCard({ title, value, subtitle, icon, trend, className }: StatCardProps) {
  return (
    <Card className={cn('glass-panel', className)}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            {title}
          </p>
          <div className="text-muted-foreground/50">{icon}</div>
        </div>
        <div className="mt-4 flex items-baseline gap-2">
          <h2 className="text-3xl font-bold font-mono tracking-tight">{value}</h2>
          {subtitle && (
            <span
              className={cn(
                'text-sm font-medium',
                trend === 'up'
                  ? 'text-success'
                  : trend === 'down'
                    ? 'text-destructive'
                    : 'text-muted-foreground',
              )}
            >
              {subtitle}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
