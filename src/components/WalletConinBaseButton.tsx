import React from "react";
import { injected, useAccount, useConnect, useDisconnect } from "wagmi";


 export const WalletConinBaseButton =()=>{
    const { address ,isConnected } =useAccount();
    const { connect,connectors,isPending} = useConnect();
    const { disconnect} =useDisconnect()

    const disConnectWallet =()=>{disconnect()}

    const onConnected =(connector:any)=>{
        console.log(connector,"connector!!")
        connect({ connector: connector[0] })
    }
    console.log(isConnected,"isConnected")
    console.log(address,"address")
    console.log(connectors,"connectors")
    return <div>
        {
            isConnected ? (
                <div>

                    <p style={{color:'red'}}>当前钱包的地址:{address}</p>
                    <button style={{background:'blue'}} onClick={()=>disConnectWallet}>链接当前钱包</button>
                </div>
            ) :(<>
                  {
                      connectors.map( connector => (
                         <button style={{background:'red'}} key={connector.uid}  onClick={()=>onConnected( connector)}>
                            链接{connector?.name}
                            {
                                !connector.ready && "不可用"
                            }
                            { isPending && "连接中..." }
                         </button>
                      ))
                  }
            </>)
        }
    
    </div>

// const { address, isConnected } = useAccount()
//   const { connect, connectors, error, isPending } = useConnect()  // 无 connector 参数
//   const { disconnect } = useDisconnect()

//   // 找到 injected 连接器（MetaMask 等浏览器注入的钱包）
//   const metaMaskConnector = connectors.find((c) => c.id === 'injected')

//   if (isConnected) {
//     return (
//       <div>
//         <p>已连接地址: {address}</p>
//         <button onClick={() => disconnect()}>断开连接</button>
//       </div>
//     )
//   }

//   if (!metaMaskConnector) {
//     return <p>MetaMask 未安装或不可用</p>
//   }

//   return (
//     <div>
//       <button 
//         onClick={() => connect({ connector: metaMaskConnector })}  // 在 connect() 中指定 connector
//         disabled={!metaMaskConnector.ready || isPending}
//       >
//         {isPending ? '连接中...' : '连接 MetaMask'}
//       </button>
//       {error && <p style={{ color: 'red' }}>错误: {error.message}</p>}
//     </div>
//   )
}