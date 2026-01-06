import { createFileRoute } from '@tanstack/react-router'
import { NotFound } from '@/components/NotFound'

export const Route = createFileRoute('/$catchall')({
  component: CatchAll,
})

function CatchAll() {
  return <NotFound />
}
