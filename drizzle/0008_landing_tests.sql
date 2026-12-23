CREATE TABLE "landing_signups" (
	"id" serial PRIMARY KEY NOT NULL,
	"test_id" integer NOT NULL,
	"email" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "landing_tests" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"pitch" text NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "landing_visits" (
	"id" serial PRIMARY KEY NOT NULL,
	"test_id" integer NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "landing_signups" ADD CONSTRAINT "landing_signups_test_id_landing_tests_id_fk" FOREIGN KEY ("test_id") REFERENCES "public"."landing_tests"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "landing_visits" ADD CONSTRAINT "landing_visits_test_id_landing_tests_id_fk" FOREIGN KEY ("test_id") REFERENCES "public"."landing_tests"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "landing_signups_test_email_idx" ON "landing_signups" USING btree ("test_id","email");--> statement-breakpoint
CREATE UNIQUE INDEX "landing_tests_slug_idx" ON "landing_tests" USING btree ("slug");--> statement-breakpoint
CREATE INDEX "landing_visits_test_idx" ON "landing_visits" USING btree ("test_id");