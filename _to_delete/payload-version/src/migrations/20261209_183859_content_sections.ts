import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_logos_kind" AS ENUM('client', 'partner');
  CREATE TABLE "logos" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"logo_id" integer NOT NULL,
  	"kind" "enum_logos_kind" DEFAULT 'client' NOT NULL,
  	"website" varchar,
  	"order" numeric DEFAULT 100,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "homepage_approach" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "homepage_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"quote" varchar,
  	"name" varchar,
  	"organisation" varchar
  );
  
  CREATE TABLE "homepage_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "_homepage_v_version_approach" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_homepage_v_version_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"quote" varchar,
  	"name" varchar,
  	"organisation" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_homepage_v_version_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "site_settings_forums" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"summary" varchar
  );
  
  CREATE TABLE "site_settings_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "logos_id" integer;
  ALTER TABLE "homepage" ADD COLUMN "approach_title" varchar DEFAULT 'A clear process, from first call to final report';
  ALTER TABLE "_homepage_v" ADD COLUMN "version_approach_title" varchar DEFAULT 'A clear process, from first call to final report';
  ALTER TABLE "site_settings" ADD COLUMN "content_version" numeric DEFAULT 0;
  ALTER TABLE "logos" ADD CONSTRAINT "logos_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_approach" ADD CONSTRAINT "homepage_approach_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_testimonials" ADD CONSTRAINT "homepage_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_faqs" ADD CONSTRAINT "homepage_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_version_approach" ADD CONSTRAINT "_homepage_v_version_approach_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_version_testimonials" ADD CONSTRAINT "_homepage_v_version_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_version_faqs" ADD CONSTRAINT "_homepage_v_version_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_forums" ADD CONSTRAINT "site_settings_forums_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_rels" ADD CONSTRAINT "site_settings_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_rels" ADD CONSTRAINT "site_settings_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "logos_logo_idx" ON "logos" USING btree ("logo_id");
  CREATE INDEX "logos_updated_at_idx" ON "logos" USING btree ("updated_at");
  CREATE INDEX "logos_created_at_idx" ON "logos" USING btree ("created_at");
  CREATE INDEX "homepage_approach_order_idx" ON "homepage_approach" USING btree ("_order");
  CREATE INDEX "homepage_approach_parent_id_idx" ON "homepage_approach" USING btree ("_parent_id");
  CREATE INDEX "homepage_testimonials_order_idx" ON "homepage_testimonials" USING btree ("_order");
  CREATE INDEX "homepage_testimonials_parent_id_idx" ON "homepage_testimonials" USING btree ("_parent_id");
  CREATE INDEX "homepage_faqs_order_idx" ON "homepage_faqs" USING btree ("_order");
  CREATE INDEX "homepage_faqs_parent_id_idx" ON "homepage_faqs" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_version_approach_order_idx" ON "_homepage_v_version_approach" USING btree ("_order");
  CREATE INDEX "_homepage_v_version_approach_parent_id_idx" ON "_homepage_v_version_approach" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_version_testimonials_order_idx" ON "_homepage_v_version_testimonials" USING btree ("_order");
  CREATE INDEX "_homepage_v_version_testimonials_parent_id_idx" ON "_homepage_v_version_testimonials" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_version_faqs_order_idx" ON "_homepage_v_version_faqs" USING btree ("_order");
  CREATE INDEX "_homepage_v_version_faqs_parent_id_idx" ON "_homepage_v_version_faqs" USING btree ("_parent_id");
  CREATE INDEX "site_settings_forums_order_idx" ON "site_settings_forums" USING btree ("_order");
  CREATE INDEX "site_settings_forums_parent_id_idx" ON "site_settings_forums" USING btree ("_parent_id");
  CREATE INDEX "site_settings_rels_order_idx" ON "site_settings_rels" USING btree ("order");
  CREATE INDEX "site_settings_rels_parent_idx" ON "site_settings_rels" USING btree ("parent_id");
  CREATE INDEX "site_settings_rels_path_idx" ON "site_settings_rels" USING btree ("path");
  CREATE INDEX "site_settings_rels_media_id_idx" ON "site_settings_rels" USING btree ("media_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_logos_fk" FOREIGN KEY ("logos_id") REFERENCES "public"."logos"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_logos_id_idx" ON "payload_locked_documents_rels" USING btree ("logos_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_approach" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_testimonials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_version_approach" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_version_testimonials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_version_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_forums" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "logos" CASCADE;
  DROP TABLE "homepage_approach" CASCADE;
  DROP TABLE "homepage_testimonials" CASCADE;
  DROP TABLE "homepage_faqs" CASCADE;
  DROP TABLE "_homepage_v_version_approach" CASCADE;
  DROP TABLE "_homepage_v_version_testimonials" CASCADE;
  DROP TABLE "_homepage_v_version_faqs" CASCADE;
  DROP TABLE "site_settings_forums" CASCADE;
  DROP TABLE "site_settings_rels" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_logos_fk";
  
  DROP INDEX "payload_locked_documents_rels_logos_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "logos_id";
  ALTER TABLE "homepage" DROP COLUMN "approach_title";
  ALTER TABLE "_homepage_v" DROP COLUMN "version_approach_title";
  ALTER TABLE "site_settings" DROP COLUMN "content_version";
  DROP TYPE "public"."enum_logos_kind";`)
}
