import { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import { Toaster as Sonner } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { TxLineProvider } from './contexts/txline-context'

import Layout from './components/Layout'
import Index from './pages/Index'
import Agents from './pages/Agents'
import Monitor from './pages/Monitor'
import Strategies from './pages/Strategies'
import Liquidity from './pages/Liquidity'
import Analytics from './pages/Analytics'
import Logs from './pages/Logs'
import NotFound from './pages/NotFound'

const App = () => {
  // Force dark mode for institutional look
  useEffect(() => {
    document.documentElement.classList.add('dark')
  }, [])

  return (
    <TxLineProvider>
      <BrowserRouter>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Index />} />
              <Route path="/agents" element={<Agents />} />
              <Route path="/monitor" element={<Monitor />} />
              <Route path="/strategies" element={<Strategies />} />
              <Route path="/liquidity" element={<Liquidity />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/logs" element={<Logs />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </TooltipProvider>
      </BrowserRouter>
    </TxLineProvider>
  )
}

export default App
