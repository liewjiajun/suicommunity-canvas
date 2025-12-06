import { useEffect } from 'react'
import { ConnectButton, useWallets } from '@mysten/dapp-kit'

function Shell() {
  const wallets = useWallets()

  useEffect(() => {
    // Debug: Log detected wallets
    console.log('Detected wallets:', wallets)
    wallets.forEach((wallet) => {
      console.log(`- ${wallet.name}: ${wallet.installed ? 'Installed' : 'Not installed'}`)
    })
  }, [wallets])

  return (
    <header className="border-b border-terminal-glow/20 bg-terminal-bg/50 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-terminal-glow animate-pulse-glow">
          Sui Community Canvas
        </h1>
        <div className="flex items-center gap-4">
          {wallets.length === 0 && (
            <span className="text-terminal-dim text-sm font-mono">
              No wallets detected
            </span>
          )}
          <ConnectButton />
        </div>
      </div>
    </header>
  )
}

export default Shell

