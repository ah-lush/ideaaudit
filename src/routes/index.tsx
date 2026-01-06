import { Button } from '@/components/ui/button'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <div className="text-3xl font-bold">
      This is some simple text
      <Button>shadcn button</Button>
    </div>
  )
}
