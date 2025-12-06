import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import Shell from './components/Shell'
import Stage from './components/Stage'

function App() {
  return (
    <div className="min-h-screen bg-terminal-bg">
      <Shell />
      <Stage />
      <Analytics />
      <SpeedInsights />
    </div>
  )
}

export default App

