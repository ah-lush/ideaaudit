import { relations } from 'drizzle-orm'
import { boolean, index, integer, json, pgTable, serial, text, timestamp, uuid } from 'drizzle-orm/pg-core'

export const todos = pgTable('todos', {
  id: serial().primaryKey(),
  title: text().notNull(),
  createdAt: timestamp('created_at').defaultNow(),
})

export const users = pgTable(
  'users',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    name: text('name').notNull(),
    email: text('email').notNull().unique(),
    password: text('password').notNull(),
    role: text('role', { enum: ['user', 'admin'] })
      .default('user')
      .notNull(),
    isEmailVerified: boolean('is_email_verified').default(false).notNull(),
    avatar: text('avatar'),
    status: text('status', { enum: ['active', 'inactive'] })
      .default('active')
      .notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
    lastLoginAt: timestamp('last_login_at'),
  },
  (table) => ({
    emailIdx: index('users_email_idx').on(table.email),
  }),
)

export const verificationTokens = pgTable(
  'verification_tokens',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id')
      .references(() => users.id, { onDelete: 'cascade' })
      .notNull(),
    type: text('type', {
      enum: ['email_verification', 'password_reset'],
    }).notNull(),
    token: text('token').notNull().unique(),
    expiresAt: timestamp('expires_at').notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    used: boolean('used').default(false).notNull(),
  },
  (table) => ({
    userIdIdx: index('verification_tokens_user_id_idx').on(table.userId),
    tokenIdx: index('verification_tokens_token_idx').on(table.token),
  }),
)

export const refreshTokens = pgTable(
  'refresh_tokens',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id')
      .references(() => users.id, { onDelete: 'cascade' })
      .notNull(),
    token: text('token').notNull().unique(),
    expiresAt: timestamp('expires_at').notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    revoked: boolean('revoked').default(false).notNull(),
  },
  (table) => ({
    userIdIdx: index('refresh_tokens_user_id_idx').on(table.userId),
    tokenIdx: index('refresh_tokens_token_idx').on(table.token),
  }),
)

export const passwordResetHistory = pgTable('password_reset_history', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  resetAt: timestamp('reset_at').defaultNow().notNull(),
  ipAddress: text('ip_address'),
  userAgent: text('user_agent'),
})

// Validation Jobs Table
export const validationJobs = pgTable('validation_jobs', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),

  // Job status
  status: text('status', {
    enum: ['pending', 'processing', 'completed', 'failed', 'cancelled']
  }).default('pending').notNull(),
  progress: integer('progress').default(0).notNull(), // 0-100
  currentStep: text('current_step'), // e.g., "market_analysis"

  // Input data
  projectName: text('project_name').notNull(),
  idea: text('idea').notNull(),
  industry: text('industry').notNull(), // Category from 30-40 options
  team: text('team').notNull(), // Team size description

  // Inngest integration
  inngestJobId: text('inngest_job_id').unique(),
  inngestRunId: text('inngest_run_id'),

  // Results
  reportData: text('report_data'), // JSON stringified InsightReport
  errorMessage: text('error_message'),

  // Timestamps
  createdAt: timestamp('created_at').defaultNow().notNull(),
  startedAt: timestamp('started_at'),
  completedAt: timestamp('completed_at'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),

  // Retry tracking
  attemptCount: integer('attempt_count').default(0).notNull(),
  lastAttemptAt: timestamp('last_attempt_at'),
}, (table) => ({
  userIdIdx: index('validation_jobs_user_id_idx').on(table.userId),
  statusIdx: index('validation_jobs_status_idx').on(table.status),
}))

// User Subscriptions Table
export const userSubscriptions = pgTable('user_subscriptions', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull().unique(),

  tier: text('tier', { enum: ['free', 'pro'] }).default('free').notNull(),

  // Usage tracking
  validationsThisMonth: integer('validations_this_month').default(0).notNull(),
  validationsLimit: integer('validations_limit').default(3).notNull(), // 3 for free, -1 for unlimited

  // Subscription metadata (for future Stripe integration)
  stripeCustomerId: text('stripe_customer_id'),
  stripeSubscriptionId: text('stripe_subscription_id'),
  currentPeriodStart: timestamp('current_period_start'),
  currentPeriodEnd: timestamp('current_period_end'),

  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index('user_subscriptions_user_id_idx').on(table.userId),
}))

// Insights Table (stores completed validation reports)
export const insights = pgTable('insights', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  validationJobId: uuid('validation_job_id').references(() => validationJobs.id, { onDelete: 'set null' }),

  // Basic info
  projectName: text('project_name').notNull(),
  idea: text('idea').notNull(),
  industry: text('industry').notNull(),
  team: text('team').notNull(),

  // Full report data (JSON)
  reportData: text('report_data').notNull(), // JSON stringified InsightReport

  // Metadata
  overallScore: integer('overall_score'), // 0-100
  status: text('status', { enum: ['draft', 'completed', 'archived'] }).default('completed').notNull(),

  // Timestamps
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index('insights_user_id_idx').on(table.userId),
  validationJobIdIdx: index('insights_validation_job_id_idx').on(table.validationJobId),
  statusIdx: index('insights_status_idx').on(table.status),
  createdAtIdx: index('insights_created_at_idx').on(table.createdAt),
}))

// Scraped Data Cache Table (optional, for caching scraped content)
export const scrapedDataCache = pgTable('scraped_data_cache', {
  id: uuid('id').defaultRandom().primaryKey(),
  url: text('url').notNull().unique(),
  content: text('content').notNull(),
  metadata: json('metadata'), // { title, description, etc }
  category: text('category'), // 'market', 'competition', 'tech', etc.
  scrapedAt: timestamp('scraped_at').defaultNow().notNull(),
  expiresAt: timestamp('expires_at').notNull(), // Cache for 7 days
}, (table) => ({
  urlIdx: index('scraped_data_cache_url_idx').on(table.url),
  categoryIdx: index('scraped_data_cache_category_idx').on(table.category),
  expiresIdx: index('scraped_data_cache_expires_idx').on(table.expiresAt),
}))

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  verificationTokens: many(verificationTokens),
  refreshTokens: many(refreshTokens),
  passwordResetHistory: many(passwordResetHistory),
  validationJobs: many(validationJobs),
  userSubscription: many(userSubscriptions),
  insights: many(insights),
}))

export const verificationTokensRelations = relations(verificationTokens, ({ one }) => ({
  user: one(users, {
    fields: [verificationTokens.userId],
    references: [users.id],
  }),
}))

export const refreshTokensRelations = relations(refreshTokens, ({ one }) => ({
  user: one(users, {
    fields: [refreshTokens.userId],
    references: [users.id],
  }),
}))

export const passwordResetHistoryRelations = relations(passwordResetHistory, ({ one }) => ({
  user: one(users, {
    fields: [passwordResetHistory.userId],
    references: [users.id],
  }),
}))

export const validationJobsRelations = relations(validationJobs, ({ one, many }) => ({
  user: one(users, {
    fields: [validationJobs.userId],
    references: [users.id],
  }),
  insights: many(insights),
}))

export const userSubscriptionsRelations = relations(userSubscriptions, ({ one }) => ({
  user: one(users, {
    fields: [userSubscriptions.userId],
    references: [users.id],
  }),
}))

export const insightsRelations = relations(insights, ({ one }) => ({
  user: one(users, {
    fields: [insights.userId],
    references: [users.id],
  }),
  validationJob: one(validationJobs, {
    fields: [insights.validationJobId],
    references: [validationJobs.id],
  }),
}))

export const scrapedDataCacheRelations = relations(scrapedDataCache, ({ one }) => ({
  // No direct relations - cached data is independent
}))
