import React from 'react'
import ReactDOM from 'react-dom/client'
import { SuiClientProvider, WalletProvider } from '@mysten/dapp-kit'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { SuiClient } from '@mysten/sui.js/client'
import App from './App.tsx'
import './index.css'

// Create a query client for React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
})

// Network configuration with SuiClient instances
const networks = {
  mainnet: new SuiClient({
    url: 'https://fullnode.mainnet.sui.io:443',
  }),
  testnet: new SuiClient({
    url: 'https://fullnode.testnet.sui.io:443',
  }),
  devnet: new SuiClient({
    url: 'https://fullnode.devnet.sui.io:443',
  }),
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <QueryClientProvider client={queryClient}>
    <SuiClientProvider 
      networks={networks} 
      defaultNetwork="mainnet"
    >
      <WalletProvider 
        autoConnect
        enableUnsafeBurner={false}
        storageKey="sui-wallet-autoconnect"
        storage={typeof window !== 'undefined' ? window.localStorage : undefined}
      >
        <App />
      </WalletProvider>
    </SuiClientProvider>
  </QueryClientProvider>,
)

