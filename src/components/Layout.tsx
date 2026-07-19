import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Header } from './Header'

export default function Layout() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background text-foreground selection:bg-primary/30">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-6 relative">
          {/* Subtle background glow effect */}
          <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-primary/5 opacity-50 blur-[100px]"></div>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
