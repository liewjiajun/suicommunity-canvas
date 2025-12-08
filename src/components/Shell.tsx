import { useState, useRef, useEffect } from 'react'
import { useConnectWallet, useDisconnectWallet, useCurrentAccount, useWallets } from '@mysten/dapp-kit'
import { config } from '../config'

const buttonStyles = "font-mono bg-transparent border border-terminal-glow text-terminal-glow px-5 py-2 rounded text-sm uppercase tracking-wider transition-all duration-200 hover:bg-terminal-glow/10 shadow-[0_0_10px_rgba(0,255,136,0.2)] hover:shadow-[0_0_20px_rgba(0,255,136,0.4)]"

function Shell() {
  const account = useCurrentAccount()
  const wallets = useWallets()
  const { mutate: connect } = useConnectWallet()
  const { mutate: disconnect } = useDisconnectWallet()
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleConnect = () => {
    if (wallets.length > 0) {
      connect({ wallet: wallets[0] })
    } else {
      window.open('https://suiwallet.com/', '_blank')
    }
  }

  const formatAddress = (addr: string) => `${addr.slice(0, 6)}...${addr.slice(-4)}`

  const copyAddress = () => {
    if (account) {
      navigator.clipboard.writeText(account.address)
      setIsOpen(false)
    }
  }

  return (
    <header className="relative z-[9999] border-b border-terminal-glow/20 bg-terminal-bg/50 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-terminal-glow animate-pulse-glow">
          {config.projectName}
        </h1>

        {account ? (
          <div className="relative" ref={dropdownRef}>
            <button onClick={() => setIsOpen(!isOpen)} className={`${buttonStyles} flex items-center gap-2`}>
              <span className="w-2 h-2 bg-terminal-glow rounded-full animate-pulse" />
              {formatAddress(account.address)}
              <ChevronIcon className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-terminal-bg border border-terminal-glow/50 rounded shadow-[0_0_20px_rgba(0,255,136,0.3)] z-[9999]">
                <div className="px-4 py-3 border-b border-terminal-glow/20">
                  <p className="text-terminal-dim text-xs uppercase tracking-wider mb-1">Connected</p>
                  <p className="text-terminal-glow font-mono text-xs break-all">{account.address}</p>
                </div>
                <div className="py-1">
                  <DropdownButton onClick={copyAddress} icon={<CopyIcon />}>
                    Copy Address
                  </DropdownButton>
                  <DropdownButton onClick={() => { disconnect(); setIsOpen(false) }} icon={<DisconnectIcon />} variant="danger">
                    Disconnect
                  </DropdownButton>
                </div>
              </div>
            )}
          </div>
        ) : (
          <button onClick={handleConnect} className={buttonStyles}>
            Connect Wallet
          </button>
        )}
      </div>
    </header>
  )
}

function DropdownButton({ onClick, icon, children, variant }: {
  onClick: () => void
  icon: React.ReactNode
  children: React.ReactNode
  variant?: 'danger'
}) {
  const colorClass = variant === 'danger'
    ? 'text-red-400 hover:bg-red-400/10'
    : 'text-terminal-glow hover:bg-terminal-glow/10'

  return (
    <button onClick={onClick} className={`w-full px-4 py-2 text-left font-mono text-sm transition-colors flex items-center gap-2 ${colorClass}`}>
      {icon}
      {children}
    </button>
  )
}

const ChevronIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
)

const CopyIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
)

const DisconnectIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
  </svg>
)

export default Shell
