import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { WagmiProvider } from 'wagmi'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WalletConinBaseButton } from './components/WalletConinBaseButton'
import { wagmiConfig } from './wagmisconfig'
function App() {
  const [count, setCount] = useState(0)
  const queryClient = new QueryClient();

  return (
    <div>
      <QueryClientProvider client={queryClient}>
        <WagmiProvider config={wagmiConfig}>
          <div style={{ padding: 40 }}>
            <h1>coinbase wallet + wagmi 连接例子</h1>
            <WalletConinBaseButton />
          </div>
        </WagmiProvider>
      </QueryClientProvider>
    </div>
  )
}

export default App
