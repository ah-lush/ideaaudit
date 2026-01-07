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
import { Loader2, Plus } from 'lucide-react'
import { useState } from 'react'

const CATEGORIES = [
  'SaaS',
  'E-commerce',
  'Mobile App',
  'Marketplace',
  'Fintech',
  'Healthtech',
  'Edtech',
  'B2B',
  'Consumer',
  'Other',
]

interface CreateAnalysisDrawerProps {
  trigger?: React.ReactNode
}

export function CreateAnalysisDrawer({ trigger }: CreateAnalysisDrawerProps) {
  const [open, setOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    const formData = new FormData(e.currentTarget)
    console.log({
      projectName: formData.get('projectName'),
      idea: formData.get('idea'),
      category: formData.get('category'),
      peopleInvolved: formData.get('peopleInvolved'),
    })
    setIsSubmitting(false)
    setOpen(false)
  }

  const defaultTrigger = (
    <Button>
      <Plus className="h-4 w-4 mr-2" />
      Create Analysis
    </Button>
  )

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>{trigger || defaultTrigger}</DrawerTrigger>
      <DrawerContent className="overflow-y-auto">
        <div className="mx-auto w-full max-w-md">
          <DrawerHeader>
            <DrawerTitle>Create New Analysis</DrawerTitle>
            <DrawerDescription>
              Provide details about your project idea to get a comprehensive validation report.
            </DrawerDescription>
          </DrawerHeader>
          <form onSubmit={handleSubmit} className="space-y-6 px-4">
            <div className="space-y-2">
              <Label htmlFor="projectName">Project Name</Label>
              <Input
                id="projectName"
                name="projectName"
                placeholder="My awesome project"
                required
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="idea">Describe Your Idea</Label>
              <Textarea
                id="idea"
                name="idea"
                placeholder="Tell us about your project idea, the problem it solves, and your target audience..."
                required
                rows={6}
                className="w-full resize-none"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select name="category" required>
                <SelectTrigger id="category" className="w-full">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="peopleInvolved">People Involved</Label>
              <Input
                id="peopleInvolved"
                name="peopleInvolved"
                type="number"
                min="1"
                placeholder="1"
                required
                className="w-full"
              />
              <p className="text-xs text-muted-foreground">
                Number of team members or co-founders
              </p>
            </div>

            <DrawerFooter className="px-0 pb-6">
              <DrawerClose asChild>
                <Button variant="outline" disabled={isSubmitting}>
                  Cancel
                </Button>
              </DrawerClose>
              <Button type="submit" disabled={isSubmitting} className="min-w-32">
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating...
                  </>
                ) : (
                  'Create Analysis'
                )}
              </Button>
            </DrawerFooter>
          </form>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
