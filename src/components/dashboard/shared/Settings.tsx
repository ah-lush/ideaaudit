import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { useAuth } from '@/hooks/use-auth'
import { TABLE_ANIMATION_VARIANTS } from '@/lib/constants'
import type { UpdateProfileInput } from '@/validators/user-validator'
import { updateProfileSchema } from '@/validators/user-validator'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { Bell, Camera, Loader2, Smartphone } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

export function Settings() {
  const { user } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [notifications, setNotifications] = useState({
    inApp: true,
    push: false,
  })

  const form = useForm<UpdateProfileInput>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
    },
  })

  const onSubmit = async (data: UpdateProfileInput) => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    console.log('Updating profile:', data)
    console.log('Notification settings:', notifications)
    setIsLoading(false)
  }

  const initials = user?.name
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()

  return (
    <div className="min-h-screen bg-background">
      <motion.div
        className="max-w-2xl mx-auto px-4 py-12"
        variants={TABLE_ANIMATION_VARIANTS.container}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={TABLE_ANIMATION_VARIANTS.item} className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-3">Settings</h1>
          <p className="text-muted-foreground text-lg">Manage your profile and preferences</p>
        </motion.div>

        <motion.div variants={TABLE_ANIMATION_VARIANTS.item} className="space-y-8">
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <div className="relative">
                <Avatar className="h-28 w-28 ring-4 ring-border">
                  <AvatarImage src={user?.avatar} />
                  <AvatarFallback className="text-2xl bg-primary text-primary-foreground">{initials}</AvatarFallback>
                </Avatar>
                <Button
                  variant="outline"
                  size="icon"
                  className="absolute -bottom-2 -right-2 rounded-full h-10 w-10 shadow-lg"
                >
                  <Camera className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">JPG, PNG or GIF. Max 2MB.</p>
            </div>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel className="text-base font-medium">Display Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Your name" {...field} className="h-12 text-base" />
                    </FormControl>
                    <FormDescription className="text-sm">
                      This name will be displayed across the platform
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>

          <Separator className="my-8" />

          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-2">Notifications</h2>
              <p className="text-sm text-muted-foreground">Choose how you want to be notified</p>
            </div>

            <div className="space-y-5">
              <div className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/5 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Bell className="h-5 w-5 text-primary" />
                  </div>
                  <div className="space-y-0.5">
                    <Label htmlFor="in-app" className="text-base font-medium cursor-pointer">
                      In-App Notifications
                    </Label>
                    <p className="text-sm text-muted-foreground">Receive notifications within the app</p>
                  </div>
                </div>
                <Switch
                  id="in-app"
                  checked={notifications.inApp}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, inApp: checked })}
                />
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/5 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Smartphone className="h-5 w-5 text-primary" />
                  </div>
                  <div className="space-y-0.5">
                    <Label htmlFor="push" className="text-base font-medium cursor-pointer">
                      Push Notifications
                    </Label>
                    <p className="text-sm text-muted-foreground">Receive push notifications on your device</p>
                  </div>
                </div>
                <Switch
                  id="push"
                  checked={notifications.push}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, push: checked })}
                />
              </div>
            </div>
          </div>

          <Separator className="my-8" />

          <motion.div className="flex justify-end gap-3" variants={TABLE_ANIMATION_VARIANTS.item}>
            <Button variant="outline" onClick={() => form.reset()} className="px-6" type="button">
              Reset
            </Button>
            <Button onClick={form.handleSubmit(onSubmit)} disabled={isLoading} className="px-6 min-w-32">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}
