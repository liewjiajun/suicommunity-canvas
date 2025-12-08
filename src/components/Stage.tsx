function Stage() {
  return (
    <main className="container mx-auto px-6 py-16">
      <div className="max-w-4xl mx-auto">
        {/* Terminal-style container */}
        <div className="relative border border-terminal-glow/30 bg-terminal-bg/80 backdrop-blur-sm rounded-lg p-12 shadow-2xl">
          {/* Scanline effect overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-terminal-glow/5 via-transparent to-terminal-glow/5 opacity-50 pointer-events-none rounded-lg"></div>
          
          {/* Main content */}
          <div className="relative z-10 space-y-8">
            {/* Main text */}
            <div className="text-center space-y-4">
              <h2 className="text-5xl font-bold text-terminal-glow animate-pulse-glow tracking-wider">
                Uplink Established. Channel Open.
              </h2>
              
              {/* Terminal prompt effect */}
              <div className="flex items-center justify-center gap-2 mt-8">
                <span className="text-terminal-glow font-mono text-lg">$</span>
                <span className="text-terminal-dim font-mono text-lg animate-flicker">_</span>
              </div>
            </div>

            {/* Subtext */}
            <div className="mt-12 pt-8 border-t border-terminal-glow/20">
              <p className="text-terminal-dim text-lg text-center leading-relaxed font-mono">
                This canvas is live on Sui Mainnet.
              </p>
              <p className="text-terminal-dim text-lg text-center leading-relaxed font-mono mt-2">
                Awaiting community consensus for Protocol 1.
              </p>
            </div>

            {/* Status indicator */}
            <div className="flex items-center justify-center gap-3 mt-12">
              <div className="w-3 h-3 bg-terminal-glow rounded-full animate-pulse shadow-[0_0_10px_#00ff88]"></div>
              <span className="text-terminal-dim font-mono text-sm uppercase tracking-wider">
                System Online
              </span>
            </div>
          </div>

          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-terminal-glow/50"></div>
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-terminal-glow/50"></div>
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-terminal-glow/50"></div>
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-terminal-glow/50"></div>
        </div>

        {/* Additional sci-fi elements */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 text-terminal-dim/60 text-xs font-mono uppercase tracking-widest">
            <span>Network:</span>
            <span className="text-terminal-glow">Mainnet</span>
            <span className="mx-2">•</span>
            <span>Chain ID:</span>
            <span className="text-terminal-glow">Sui</span>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Stage




