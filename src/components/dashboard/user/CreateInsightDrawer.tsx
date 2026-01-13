import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { useTRPC } from '@/integrations/trpc/react'
import { Loader2, Plus } from 'lucide-react'
import { useState } from 'react'
import { useRouter } from '@tanstack/react-router'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'
import { IDEA_CATEGORIES } from '@/config/categories'

interface CreateInsightDrawerProps {
  trigger?: React.ReactNode
}

export function CreateInsightDrawer({ trigger }: CreateInsightDrawerProps) {
  const [open, setOpen] = useState(false)
  const router = useRouter()
  const trpc = useTRPC()

  const createValidation = useMutation(
    trpc.validation.create.mutationOptions({
      onSuccess: () => {
        toast.success('Validation started! This will take 5-10 minutes.')
        setOpen(false)
        // Navigate to insights page where they can see progress
        router.navigate({ to: '/dashboard/insights' })
      },
      onError: (error: Error) => {
        toast.error(error.message || 'Failed to create validation')
      },
    })
  )

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const data = {
      projectName: formData.get('projectName') as string,
      idea: formData.get('idea') as string,
      industry: formData.get('category') as string,
      team: formData.get('peopleInvolved') as string,
    }
    createValidation.mutate(data)
  }

  const defaultTrigger = (
    <Button>
      <Plus className="h-4 w-4 mr-2" />
      New Validation
    </Button>
  )

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>{trigger || defaultTrigger}</DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-md">
          <DrawerHeader>
            <DrawerTitle>Validate Your Startup Idea</DrawerTitle>
            <DrawerDescription>
              Provide details about your project to get a comprehensive AI-powered validation report.
            </DrawerDescription>
          </DrawerHeader>
          <form onSubmit={handleSubmit} className="space-y-6 px-4">
            <div className="space-y-2">
              <Label htmlFor="projectName">Project Name *</Label>
              <Input id="projectName" name="projectName" placeholder="My awesome project" required className="w-full" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="idea">Describe Your Idea *</Label>
              <Textarea
                id="idea"
                name="idea"
                placeholder="Tell us about your project idea, the problem it solves, your target audience, and your unique value proposition..."
                required
                rows={6}
                className="w-full resize-none"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Industry Category *</Label>
              <Select name="category" required>
                <SelectTrigger id="category" className="w-full">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {IDEA_CATEGORIES.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="peopleInvolved">Team Size *</Label>
              <Input
                id="peopleInvolved"
                name="peopleInvolved"
                type="number"
                min="1"
                placeholder="1"
                required
                className="w-full"
              />
              <p className="text-xs text-muted-foreground">Number of team members or co-founders</p>
            </div>

            <DrawerFooter className="px-0 pb-6">
              <DrawerClose asChild>
                <Button variant="outline" disabled={createValidation.isPending}>
                  Cancel
                </Button>
              </DrawerClose>
              <Button type="submit" disabled={createValidation.isPending} className="min-w-32">
                {createValidation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Starting...
                  </>
                ) : (
                  'Start Validation'
                )}
              </Button>
            </DrawerFooter>
          </form>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
