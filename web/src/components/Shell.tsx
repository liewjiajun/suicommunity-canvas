import { ConnectButton } from '@mysten/dapp-kit'

function Shell() {
  return (
    <header className="border-b border-terminal-glow/20 bg-terminal-bg/50 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-terminal-glow animate-pulse-glow">
          Sui Community Canvas
        </h1>
        <ConnectButton />
      </div>
    </header>
  )
}

export default Shell

