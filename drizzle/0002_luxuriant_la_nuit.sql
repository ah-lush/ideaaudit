CREATE TABLE "insights" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"validation_job_id" uuid,
	"project_name" text NOT NULL,
	"idea" text NOT NULL,
	"industry" text NOT NULL,
	"team" text NOT NULL,
	"report_data" text NOT NULL,
	"overall_score" integer,
	"status" text DEFAULT 'completed' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "scraped_data_cache" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"url" text NOT NULL,
	"content" text NOT NULL,
	"metadata" json,
	"category" text,
	"scraped_at" timestamp DEFAULT now() NOT NULL,
	"expires_at" timestamp NOT NULL,
	CONSTRAINT "scraped_data_cache_url_unique" UNIQUE("url")
);
--> statement-breakpoint
CREATE TABLE "user_subscriptions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"tier" text DEFAULT 'free' NOT NULL,
	"validations_this_month" integer DEFAULT 0 NOT NULL,
	"validations_limit" integer DEFAULT 3 NOT NULL,
	"stripe_customer_id" text,
	"stripe_subscription_id" text,
	"current_period_start" timestamp,
	"current_period_end" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "user_subscriptions_user_id_unique" UNIQUE("user_id")
);
--> statement-breakpoint
CREATE TABLE "validation_jobs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"status" text DEFAULT 'pending' NOT NULL,
	"progress" integer DEFAULT 0 NOT NULL,
	"current_step" text,
	"project_name" text NOT NULL,
	"idea" text NOT NULL,
	"industry" text NOT NULL,
	"team" text NOT NULL,
	"inngest_job_id" text,
	"inngest_run_id" text,
	"report_data" text,
	"error_message" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"started_at" timestamp,
	"completed_at" timestamp,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"attempt_count" integer DEFAULT 0 NOT NULL,
	"last_attempt_at" timestamp,
	CONSTRAINT "validation_jobs_inngest_job_id_unique" UNIQUE("inngest_job_id")
);
--> statement-breakpoint
ALTER TABLE "insights" ADD CONSTRAINT "insights_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "insights" ADD CONSTRAINT "insights_validation_job_id_validation_jobs_id_fk" FOREIGN KEY ("validation_job_id") REFERENCES "public"."validation_jobs"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_subscriptions" ADD CONSTRAINT "user_subscriptions_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "validation_jobs" ADD CONSTRAINT "validation_jobs_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "insights_user_id_idx" ON "insights" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "insights_validation_job_id_idx" ON "insights" USING btree ("validation_job_id");--> statement-breakpoint
CREATE INDEX "insights_status_idx" ON "insights" USING btree ("status");--> statement-breakpoint
CREATE INDEX "insights_created_at_idx" ON "insights" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "scraped_data_cache_url_idx" ON "scraped_data_cache" USING btree ("url");--> statement-breakpoint
CREATE INDEX "scraped_data_cache_category_idx" ON "scraped_data_cache" USING btree ("category");--> statement-breakpoint
CREATE INDEX "scraped_data_cache_expires_idx" ON "scraped_data_cache" USING btree ("expires_at");--> statement-breakpoint
CREATE INDEX "user_subscriptions_user_id_idx" ON "user_subscriptions" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "validation_jobs_user_id_idx" ON "validation_jobs" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "validation_jobs_status_idx" ON "validation_jobs" USING btree ("status");