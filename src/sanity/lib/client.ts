import { createClient } from 'next-sanity'

const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-01'

type SanityClientInstance = ReturnType<typeof createClient>

let clientInstance: SanityClientInstance | undefined
let writeClientInstance: SanityClientInstance | undefined

function createSanityClient(write = false): SanityClientInstance {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
  if (!projectId) {
    throw new Error('Missing environment variable: NEXT_PUBLIC_SANITY_PROJECT_ID')
  }

  return createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: !write,
    ...(write ? { token: process.env.SANITY_API_TOKEN } : { perspective: 'published' as const }),
    timeout: 120000,
  })
}

function getClient(): SanityClientInstance {
  clientInstance ??= createSanityClient()
  return clientInstance
}

function getWriteClient(): SanityClientInstance {
  writeClientInstance ??= createSanityClient(true)
  return writeClientInstance
}

function createLazyClient(getInstance: () => SanityClientInstance): SanityClientInstance {
  return new Proxy({} as SanityClientInstance, {
    get(_target, property) {
      const instance = getInstance()
      const value = Reflect.get(instance, property, instance)
      return typeof value === 'function' ? value.bind(instance) : value
    },
  })
}

export const client = createLazyClient(getClient)
export const writeClient = createLazyClient(getWriteClient)

