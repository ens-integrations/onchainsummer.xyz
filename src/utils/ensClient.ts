import { createPublicClient, http } from 'viem-v2'
import { mainnet } from 'viem-v2/chains'

// ENSv2 needs the Universal Resolver used by viem >= 2.35, while wagmi v1 is
// built on viem v1. This client is only for ENS lookups, and uses the same
// public RPC as viem v1 does by default.
export const ensClient = createPublicClient({
  chain: mainnet,
  transport: http('https://cloudflare-eth.com'),
})

/** Sends the ENS lookups of a mainnet viem v1 client through `ensClient`. */
export function withEnsClient<T extends { chain: { id: number } }>(
  client: T
): T {
  if (client.chain.id !== mainnet.id) return client

  const {
    getEnsAddress,
    getEnsAvatar,
    getEnsName,
    getEnsResolver,
    getEnsText,
  } = ensClient

  return Object.assign(client, {
    getEnsAddress,
    getEnsAvatar,
    getEnsName,
    getEnsResolver,
    getEnsText,
  })
}
