import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { motion } from 'framer-motion'
import { TABLE_ANIMATION_VARIANTS } from '@/lib/constants'
import { ValidationJobsTable } from './ValidationJobsTable'
import { UserInsightsTable } from './UserInsightsTable'
import { Activity, Archive } from 'lucide-react'

export function DashboardTabs() {
  return (
    <motion.div
      className="space-y-6"
      variants={TABLE_ANIMATION_VARIANTS.container}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={TABLE_ANIMATION_VARIANTS.item}>
        <Tabs defaultValue="validations" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="validations" className="gap-2">
              <Activity className="h-4 w-4" />
              Active Validations
            </TabsTrigger>
            <TabsTrigger value="insights" className="gap-2">
              <Archive className="h-4 w-4" />
              Completed Reports
            </TabsTrigger>
          </TabsList>

          <TabsContent value="validations" className="mt-6">
            <ValidationJobsTable />
          </TabsContent>

          <TabsContent value="insights" className="mt-6">
            <UserInsightsTable />
          </TabsContent>
        </Tabs>
      </motion.div>
    </motion.div>
  )
}
