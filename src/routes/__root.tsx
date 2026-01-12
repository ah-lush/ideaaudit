import { ScrollToTop } from '@/components/layout/ScrollToTop'
import { NotFound } from '@/components/NotFound'
import { Toaster } from '@/components/ui/sonner'
import { Provider } from '@/integrations/tanstack-query/root-provider'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { QueryClient } from '@tanstack/react-query'
import { createRootRouteWithContext, HeadContent, Outlet, Scripts } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import superjson from 'superjson'

import TanStackQueryDevtools from '../integrations/tanstack-query/devtools'

import appCss from '../styles.css?url'

import type { TRPCRouter } from '@/integrations/trpc/router'
import type { TRPCOptionsProxy } from '@trpc/tanstack-react-query'

interface MyRouterContext {
  queryClient: QueryClient
  trpc: TRPCOptionsProxy<TRPCRouter>
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'IdeaAudit - AI Startup Idea Validator',
      },
      {
        name: 'description',
        content:
          'Validate your startup idea with AI-powered market analysis, competitive insights, and comprehensive reports. Get actionable feedback in minutes.',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),
  notFoundComponent: NotFound,
  component: RootComponent,
  shellComponent: RootDocument,
})

function RootDocument() {
  const queryClient = new QueryClient({
    defaultOptions: {
      dehydrate: { serializeData: superjson.serialize },
      hydrate: { deserializeData: superjson.deserialize },
    },
  })

  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <RootDocumentContent queryClient={queryClient} />
      </body>
    </html>
  )
}

function RootDocumentContent({ queryClient }: { queryClient: QueryClient }) {
  return (
    <>
      <ScrollToTop />
      <Provider queryClient={queryClient}>
        <Outlet />
      </Provider>
      <Toaster position="top-right" closeButton />
      <TanStackDevtools
        config={{
          position: 'bottom-right',
        }}
        plugins={[
          {
            name: 'Tanstack Router',
            render: <TanStackRouterDevtoolsPanel />,
          },
          TanStackQueryDevtools,
        ]}
      />
      <Scripts />
    </>
  )
}

function RootComponent() {
  return <Outlet />
}
