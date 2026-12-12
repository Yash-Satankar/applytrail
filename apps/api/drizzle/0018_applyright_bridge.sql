ALTER TYPE "public"."event_source" ADD VALUE 'applyright';--> statement-breakpoint
CREATE TABLE "application_resumes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"application_id" uuid NOT NULL,
	"file_name" text NOT NULL,
	"label" text,
	"content" text,
	"content_hash" text NOT NULL,
	"keywords_matched" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"keyword_gaps" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"source" "event_source" NOT NULL,
	"sent_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "api_tokens" ADD COLUMN "kind" text DEFAULT 'extension' NOT NULL;--> statement-breakpoint
ALTER TABLE "application_resumes" ADD CONSTRAINT "application_resumes_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "application_resumes" ADD CONSTRAINT "application_resumes_application_id_applications_id_fk" FOREIGN KEY ("application_id") REFERENCES "public"."applications"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "application_resumes_application_idx" ON "application_resumes" USING btree ("application_id","sent_at");--> statement-breakpoint
CREATE UNIQUE INDEX "application_resumes_application_hash_uq" ON "application_resumes" USING btree ("application_id","content_hash");