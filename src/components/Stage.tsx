import { config } from '../config'

const XIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
)

function Stage() {
  const openVotePost = () => {
    window.open(config.dailyXPostUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <main className="container mx-auto px-6 py-16">
      <div className="max-w-4xl mx-auto">
        <div className="relative border border-terminal-glow/30 bg-terminal-bg/80 backdrop-blur-sm rounded-lg p-12 shadow-2xl">
          {/* Scanline overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-terminal-glow/5 via-transparent to-terminal-glow/5 opacity-50 pointer-events-none rounded-lg" />

          <div className="relative z-10 space-y-8">
            {/* Headline */}
            <h2 className="text-5xl font-bold text-terminal-glow animate-pulse-glow tracking-wider text-center">
              {config.messages.headline}
            </h2>

            {/* Status */}
            <div className="pt-8 border-t border-terminal-glow/20">
              <p className="text-terminal-dim text-lg text-center font-mono">
                {config.messages.statusMessage}
              </p>
            </div>

            {/* Vote CTA */}
            <div className="pt-8 border-t border-terminal-glow/20 text-center space-y-4">
              <p className="text-terminal-dim text-sm font-mono uppercase tracking-wider">
                {config.messages.voteCta}
              </p>
              <button
                onClick={openVotePost}
                className="inline-flex items-center gap-3 px-6 py-3 border border-terminal-glow text-terminal-glow font-mono text-sm uppercase tracking-wider rounded transition-all duration-200 hover:bg-terminal-glow/10 hover:shadow-[0_0_20px_rgba(0,255,136,0.4)]"
              >
                <XIcon />
                {config.messages.voteButtonText}
              </button>
              <p className="text-terminal-dim/60 text-xs font-mono">
                {config.messages.voteSubtext}
              </p>
            </div>

            {/* Status indicator */}
            <div className="flex items-center justify-center gap-3 pt-4">
              <span className="w-3 h-3 bg-terminal-glow rounded-full animate-pulse shadow-[0_0_10px_#00ff88]" />
              <span className="text-terminal-dim font-mono text-sm uppercase tracking-wider">
                System Online
              </span>
            </div>
          </div>

          {/* Corner accents */}
          <Corner position="top-left" />
          <Corner position="top-right" />
          <Corner position="bottom-left" />
          <Corner position="bottom-right" />
        </div>
      </div>
    </main>
  )
}

function Corner({ position }: { position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' }) {
  const positionClasses = {
    'top-left': 'top-0 left-0 border-t-2 border-l-2',
    'top-right': 'top-0 right-0 border-t-2 border-r-2',
    'bottom-left': 'bottom-0 left-0 border-b-2 border-l-2',
    'bottom-right': 'bottom-0 right-0 border-b-2 border-r-2',
  }
  return <div className={`absolute w-8 h-8 border-terminal-glow/50 ${positionClasses[position]}`} />
}

export default Stage
