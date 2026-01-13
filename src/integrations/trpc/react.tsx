import type { TRPCRouter } from '@/integrations/trpc/router'
import { createTRPCContext } from '@trpc/tanstack-react-query'
import type { QueryClient } from '@tanstack/react-query'
import { QueryClientProvider } from '@tanstack/react-query'
import type { trpcClient } from '@/integrations/tanstack-query/root-provider'

const context = createTRPCContext<TRPCRouter>()

export function TRPCProvider({
  children,
  trpcClient: client,
  queryClient,
}: {
  children: React.ReactNode
  trpcClient: typeof trpcClient
  queryClient: QueryClient
}) {
  return (
    <QueryClientProvider client={queryClient}>
      <context.TRPCProvider trpcClient={client} queryClient={queryClient}>
        {children}
      </context.TRPCProvider>
    </QueryClientProvider>
  )
}

export const useTRPC = context.useTRPC
export const useTRPCClient = context.useTRPCClient
export const trpc = context.useTRPC
