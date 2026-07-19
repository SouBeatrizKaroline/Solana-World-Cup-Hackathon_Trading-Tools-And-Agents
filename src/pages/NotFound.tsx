import { useLocation, Link } from 'react-router-dom'
import { useEffect } from 'react'
import { Terminal } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  const location = useLocation()

  useEffect(() => {
    console.error('404 Error: User attempted to access non-existent route:', location.pathname)
  }, [location.pathname])

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 animate-fade-in">
      <div className="text-center max-w-md glass-panel p-8 rounded-xl border border-white/10 space-y-6">
        <div className="flex justify-center mb-6">
          <div className="p-4 rounded-full bg-destructive/20 text-destructive">
            <Terminal size={48} />
          </div>
        </div>
        <h1 className="text-4xl font-bold font-mono tracking-tighter">ERR_404</h1>
        <p className="text-muted-foreground font-mono text-sm">
          Route <span className="text-primary">{location.pathname}</span> not recognized by the
          protocol terminal.
        </p>
        <div className="pt-4 border-t border-white/10">
          <Button asChild className="w-full font-mono shadow-glow">
            <Link href="/">Return to Dashboard</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
