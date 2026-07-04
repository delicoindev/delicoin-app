'use client'

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react'
import { PeraWalletConnect } from '@perawallet/connect'
import algosdk from 'algosdk'

// Deli Coin ASA ID
const DELI_ASA_ID = 408177774

// Shop wallet for receiving DELI
const SHOP_WALLET = 'RDEOMCWVI6ZAE6WBZ7XZESNS3EXNDDNQIFZ45NO43J27J3DM6RJZ7UJO6A'

// Algorand node connection
const algod = new algosdk.Algodv2('', 'https://mainnet-idx.algonode.cloud', '')

// Pera Wallet instance
const peraWallet = new PeraWalletConnect()

interface WalletContextType {
  address: string | null
  isConnected: boolean
  isConnecting: boolean
  deliBalance: number
  algoBalance: number
  connect: () => Promise<void>
  disconnect: () => void
  sendDeli: (amount: number, note?: string) => Promise<string>
  refreshBalances: () => Promise<void>
  error: string | null
}

const WalletContext = createContext<WalletContextType | undefined>(undefined)

export function WalletProvider({ children }: { children: ReactNode }) {
  const [address, setAddress] = useState<string | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)
  const [deliBalance, setDeliBalance] = useState(0)
  const [algoBalance, setAlgoBalance] = useState(0)
  const [error, setError] = useState<string | null>(null)

  // Check for existing session on mount
  useEffect(() => {
    const savedAddress = localStorage.getItem('walletAddress')
    if (savedAddress) {
      setAddress(savedAddress)
      setIsConnected(true)
      fetchBalances(savedAddress)
    }

    // Handle wallet disconnect events
    peraWallet.connector?.on('disconnect', () => {
      handleDisconnect()
    })

    // Handle session restore
    peraWallet.reconnectSession().then((accounts) => {
      if (accounts.length > 0) {
        const addr = accounts[0]
        setAddress(addr)
        setIsConnected(true)
        localStorage.setItem('walletAddress', addr)
        fetchBalances(addr)
      }
    }).catch(console.error)
  }, [])

  const fetchBalances = async (walletAddress: string) => {
    try {
      // Fetch account info from indexer
      const response = await fetch(
        `https://mainnet-idx.algonode.cloud/v2/accounts/${walletAddress}`
      )
      const data = await response.json()

      if (data.account) {
        // ALGO balance (in microalgos)
        const algo = data.account.amount / 1_000_000
        setAlgoBalance(algo)

        // DELI balance from assets
        const assets = data.account.assets || []
        const deliAsset = assets.find((a: { 'asset-id': number; amount: number }) => a['asset-id'] === DELI_ASA_ID)
        setDeliBalance(deliAsset ? deliAsset.amount : 0)
      }
    } catch (err) {
      console.error('Error fetching balances:', err)
    }
  }

  const refreshBalances = useCallback(async () => {
    if (address) {
      await fetchBalances(address)
    }
  }, [address])

  const connect = async () => {
    setIsConnecting(true)
    setError(null)

    try {
      const accounts = await peraWallet.connect()
      const walletAddress = accounts[0]
      
      setAddress(walletAddress)
      setIsConnected(true)
      localStorage.setItem('walletAddress', walletAddress)
      
      await fetchBalances(walletAddress)
    } catch (err: unknown) {
      console.error('Wallet connect error:', err)
      setError(err instanceof Error ? err.message : 'Failed to connect wallet')
    } finally {
      setIsConnecting(false)
    }
  }

  const handleDisconnect = () => {
    setAddress(null)
    setIsConnected(false)
    setDeliBalance(0)
    setAlgoBalance(0)
    localStorage.removeItem('walletAddress')
  }

  const disconnect = () => {
    peraWallet.disconnect()
    handleDisconnect()
  }

  const sendDeli = async (amount: number, note = 'Deli Coin Redemption'): Promise<string> => {
    if (!address) {
      throw new Error('Wallet not connected')
    }

    // Check if user has opted in to DELI
    if (deliBalance === 0) {
      // Check if they need to opt-in
      try {
        const accountInfo = await algod.accountInformation(address).do()
        const assets = accountInfo.assets || []
        const hasOptedIn = assets.some((a: { assetId: bigint }) => Number(a.assetId) === DELI_ASA_ID)
        
        if (!hasOptedIn) {
          throw new Error('Please opt-in to Deli Coin first. Use the Wallet section to add DELI to your wallet.')
        }
      } catch (err) {
        throw new Error('Could not verify DELI opt-in status')
      }
    }

    // Check balance
    if (deliBalance < amount) {
      throw new Error(`Insufficient DELI balance. You have ${deliBalance.toLocaleString()} DELI.`)
    }

    try {
      // Get suggested params
      const suggestedParams = await algod.getTransactionParams().do()

      // Create asset transfer transaction
      const txn = algosdk.makeAssetTransferTxnWithSuggestedParamsFromObject({
        sender: address,
        receiver: SHOP_WALLET,
        amount: amount,
        assetIndex: DELI_ASA_ID,
        suggestedParams,
        note: new TextEncoder().encode(note),
      })

      // Sign with Pera Wallet
      const signedTxns = await peraWallet.signTransaction([[{ txn: txn }]])

      // Submit transaction
      const sendResult = await algod.sendRawTransaction(signedTxns[0]).do()
      const txId = sendResult.txid

      // Wait for confirmation
      await algosdk.waitForConfirmation(algod, txId, 4)

      // Refresh balances
      await fetchBalances(address)

      return txId
    } catch (err) {
      console.error('Transaction error:', err)
      throw err
    }
  }

  return (
    <WalletContext.Provider
      value={{
        address,
        isConnected,
        isConnecting,
        deliBalance,
        algoBalance,
        connect,
        disconnect,
        sendDeli,
        refreshBalances,
        error,
      }}
    >
      {children}
    </WalletContext.Provider>
  )
}

export function useWallet() {
  const context = useContext(WalletContext)
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider')
  }
  return context
}

export { DELI_ASA_ID, SHOP_WALLET }