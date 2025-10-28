import { createConfig, http } from 'wagmi'
import { mainnet } from 'wagmi/chains'
import { coinbaseWallet, injected } from 'wagmi/connectors'
export const wagmiConfig = createConfig({
  chains: [mainnet],
  ssr: false, // 如果你用的是 create-react-app 或 vite，这里要 false
  connectors: [
    injected({
      target: 'metaMask', // 优先检测 MetaMask
    }),
    coinbaseWallet({
      appName: 'My DApp Example',
    }),
  ],
  transports: {
    [mainnet.id]:http(),
  },
})