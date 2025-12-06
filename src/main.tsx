import React from 'react'
import ReactDOM from 'react-dom/client'
import { SuiClientProvider, WalletProvider } from '@mysten/dapp-kit'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import App from './App.tsx'
import './index.css'

// Create a query client for React Query
const queryClient = new QueryClient()

// Configure network with Mainnet as default
const networkConfig = {
  defaultNetwork: 'mainnet' as const,
  networks: {
    mainnet: {
      url: 'https://fullnode.mainnet.sui.io:443',
    },
  },
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <SuiClientProvider 
        networks={networkConfig.networks} 
        defaultNetwork={networkConfig.defaultNetwork}
      >
        <WalletProvider autoConnect>
          <App />
        </WalletProvider>
      </SuiClientProvider>
    </QueryClientProvider>
  </React.StrictMode>,
)

