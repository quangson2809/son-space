import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_projects_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__projects_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_site_profile_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__site_profile_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "projects_evidence" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "projects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"summary" varchar,
  	"project_state" varchar,
  	"contribution" varchar,
  	"body" jsonb,
  	"published_at" timestamp(3) with time zone,
  	"public_updated_at" timestamp(3) with time zone,
  	"search_text" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_projects_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_projects_v_version_evidence" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_summary" varchar,
  	"version_project_state" varchar,
  	"version_contribution" varchar,
  	"version_body" jsonb,
  	"version_published_at" timestamp(3) with time zone,
  	"version_public_updated_at" timestamp(3) with time zone,
  	"version_search_text" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__projects_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "site_profile_interests" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "site_profile_approved_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "site_profile" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"headline" varchar,
  	"introduction" varchar,
  	"body" jsonb,
  	"_status" "enum_site_profile_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "site_profile_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"projects_id" integer
  );
  
  CREATE TABLE "_site_profile_v_version_interests" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_profile_v_version_approved_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_profile_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_name" varchar,
  	"version_headline" varchar,
  	"version_introduction" varchar,
  	"version_body" jsonb,
  	"version__status" "enum__site_profile_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_site_profile_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"projects_id" integer
  );
  
  ALTER TABLE "posts" ADD COLUMN "published_at" timestamp(3) with time zone;
  ALTER TABLE "posts" ADD COLUMN "public_updated_at" timestamp(3) with time zone;
  ALTER TABLE "posts" ADD COLUMN "search_text" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_published_at" timestamp(3) with time zone;
  ALTER TABLE "_posts_v" ADD COLUMN "version_public_updated_at" timestamp(3) with time zone;
  ALTER TABLE "_posts_v" ADD COLUMN "version_search_text" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "projects_id" integer;
  ALTER TABLE "projects_evidence" ADD CONSTRAINT "projects_evidence_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_evidence" ADD CONSTRAINT "_projects_v_version_evidence_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_parent_id_projects_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_profile_interests" ADD CONSTRAINT "site_profile_interests_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_profile"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_profile_approved_links" ADD CONSTRAINT "site_profile_approved_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_profile"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_profile_rels" ADD CONSTRAINT "site_profile_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."site_profile"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_profile_rels" ADD CONSTRAINT "site_profile_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_profile_v_version_interests" ADD CONSTRAINT "_site_profile_v_version_interests_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_profile_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_profile_v_version_approved_links" ADD CONSTRAINT "_site_profile_v_version_approved_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_profile_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_profile_v_rels" ADD CONSTRAINT "_site_profile_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_site_profile_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_profile_v_rels" ADD CONSTRAINT "_site_profile_v_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "projects_evidence_order_idx" ON "projects_evidence" USING btree ("_order");
  CREATE INDEX "projects_evidence_parent_id_idx" ON "projects_evidence" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "projects_slug_idx" ON "projects" USING btree ("slug");
  CREATE INDEX "projects_updated_at_idx" ON "projects" USING btree ("updated_at");
  CREATE INDEX "projects_created_at_idx" ON "projects" USING btree ("created_at");
  CREATE INDEX "projects__status_idx" ON "projects" USING btree ("_status");
  CREATE INDEX "_projects_v_version_evidence_order_idx" ON "_projects_v_version_evidence" USING btree ("_order");
  CREATE INDEX "_projects_v_version_evidence_parent_id_idx" ON "_projects_v_version_evidence" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_parent_idx" ON "_projects_v" USING btree ("parent_id");
  CREATE INDEX "_projects_v_version_version_slug_idx" ON "_projects_v" USING btree ("version_slug");
  CREATE INDEX "_projects_v_version_version_updated_at_idx" ON "_projects_v" USING btree ("version_updated_at");
  CREATE INDEX "_projects_v_version_version_created_at_idx" ON "_projects_v" USING btree ("version_created_at");
  CREATE INDEX "_projects_v_version_version__status_idx" ON "_projects_v" USING btree ("version__status");
  CREATE INDEX "_projects_v_created_at_idx" ON "_projects_v" USING btree ("created_at");
  CREATE INDEX "_projects_v_updated_at_idx" ON "_projects_v" USING btree ("updated_at");
  CREATE INDEX "_projects_v_latest_idx" ON "_projects_v" USING btree ("latest");
  CREATE INDEX "site_profile_interests_order_idx" ON "site_profile_interests" USING btree ("_order");
  CREATE INDEX "site_profile_interests_parent_id_idx" ON "site_profile_interests" USING btree ("_parent_id");
  CREATE INDEX "site_profile_approved_links_order_idx" ON "site_profile_approved_links" USING btree ("_order");
  CREATE INDEX "site_profile_approved_links_parent_id_idx" ON "site_profile_approved_links" USING btree ("_parent_id");
  CREATE INDEX "site_profile__status_idx" ON "site_profile" USING btree ("_status");
  CREATE INDEX "site_profile_rels_order_idx" ON "site_profile_rels" USING btree ("order");
  CREATE INDEX "site_profile_rels_parent_idx" ON "site_profile_rels" USING btree ("parent_id");
  CREATE INDEX "site_profile_rels_path_idx" ON "site_profile_rels" USING btree ("path");
  CREATE INDEX "site_profile_rels_projects_id_idx" ON "site_profile_rels" USING btree ("projects_id");
  CREATE INDEX "_site_profile_v_version_interests_order_idx" ON "_site_profile_v_version_interests" USING btree ("_order");
  CREATE INDEX "_site_profile_v_version_interests_parent_id_idx" ON "_site_profile_v_version_interests" USING btree ("_parent_id");
  CREATE INDEX "_site_profile_v_version_approved_links_order_idx" ON "_site_profile_v_version_approved_links" USING btree ("_order");
  CREATE INDEX "_site_profile_v_version_approved_links_parent_id_idx" ON "_site_profile_v_version_approved_links" USING btree ("_parent_id");
  CREATE INDEX "_site_profile_v_version_version__status_idx" ON "_site_profile_v" USING btree ("version__status");
  CREATE INDEX "_site_profile_v_created_at_idx" ON "_site_profile_v" USING btree ("created_at");
  CREATE INDEX "_site_profile_v_updated_at_idx" ON "_site_profile_v" USING btree ("updated_at");
  CREATE INDEX "_site_profile_v_latest_idx" ON "_site_profile_v" USING btree ("latest");
  CREATE INDEX "_site_profile_v_rels_order_idx" ON "_site_profile_v_rels" USING btree ("order");
  CREATE INDEX "_site_profile_v_rels_parent_idx" ON "_site_profile_v_rels" USING btree ("parent_id");
  CREATE INDEX "_site_profile_v_rels_path_idx" ON "_site_profile_v_rels" USING btree ("path");
  CREATE INDEX "_site_profile_v_rels_projects_id_idx" ON "_site_profile_v_rels" USING btree ("projects_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_projects_id_idx" ON "payload_locked_documents_rels" USING btree ("projects_id");
  -- Các bảng mới chỉ đi qua quyền Payload; Data API mặc định deny-all.
  ALTER TABLE "public"."projects_evidence" ENABLE ROW LEVEL SECURITY;
  REVOKE ALL ON TABLE "public"."projects_evidence" FROM PUBLIC, anon, authenticated;
  ALTER TABLE "public"."projects" ENABLE ROW LEVEL SECURITY;
  REVOKE ALL ON TABLE "public"."projects" FROM PUBLIC, anon, authenticated;
  ALTER TABLE "public"."_projects_v_version_evidence" ENABLE ROW LEVEL SECURITY;
  REVOKE ALL ON TABLE "public"."_projects_v_version_evidence" FROM PUBLIC, anon, authenticated;
  ALTER TABLE "public"."_projects_v" ENABLE ROW LEVEL SECURITY;
  REVOKE ALL ON TABLE "public"."_projects_v" FROM PUBLIC, anon, authenticated;
  ALTER TABLE "public"."site_profile_interests" ENABLE ROW LEVEL SECURITY;
  REVOKE ALL ON TABLE "public"."site_profile_interests" FROM PUBLIC, anon, authenticated;
  ALTER TABLE "public"."site_profile_approved_links" ENABLE ROW LEVEL SECURITY;
  REVOKE ALL ON TABLE "public"."site_profile_approved_links" FROM PUBLIC, anon, authenticated;
  ALTER TABLE "public"."site_profile" ENABLE ROW LEVEL SECURITY;
  REVOKE ALL ON TABLE "public"."site_profile" FROM PUBLIC, anon, authenticated;
  ALTER TABLE "public"."site_profile_rels" ENABLE ROW LEVEL SECURITY;
  REVOKE ALL ON TABLE "public"."site_profile_rels" FROM PUBLIC, anon, authenticated;
  ALTER TABLE "public"."_site_profile_v_version_interests" ENABLE ROW LEVEL SECURITY;
  REVOKE ALL ON TABLE "public"."_site_profile_v_version_interests" FROM PUBLIC, anon, authenticated;
  ALTER TABLE "public"."_site_profile_v_version_approved_links" ENABLE ROW LEVEL SECURITY;
  REVOKE ALL ON TABLE "public"."_site_profile_v_version_approved_links" FROM PUBLIC, anon, authenticated;
  ALTER TABLE "public"."_site_profile_v" ENABLE ROW LEVEL SECURITY;
  REVOKE ALL ON TABLE "public"."_site_profile_v" FROM PUBLIC, anon, authenticated;
  ALTER TABLE "public"."_site_profile_v_rels" ENABLE ROW LEVEL SECURITY;
  REVOKE ALL ON TABLE "public"."_site_profile_v_rels" FROM PUBLIC, anon, authenticated;
`)

  await db.execute(sql`
    UPDATE posts p SET published_at = h.first_at, public_updated_at = h.last_at
      FROM (SELECT parent_id, min(created_at) first_at, max(created_at) last_at
        FROM _posts_v WHERE version__status = 'published' GROUP BY parent_id) h
      WHERE p.id = h.parent_id;
    UPDATE _posts_v v SET
      version_published_at = (SELECT min(h.created_at) FROM _posts_v h WHERE h.parent_id = v.parent_id AND h.version__status = 'published' AND h.created_at <= v.created_at),
      version_public_updated_at = (SELECT max(h.created_at) FROM _posts_v h WHERE h.parent_id = v.parent_id AND h.version__status = 'published' AND h.created_at <= v.created_at);
  `);
  // Snapshot thuật toán tại thời điểm migration, không phụ thuộc helper ứng dụng về sau.
  const plain = (value: unknown): string => {
    if (!value || typeof value !== 'object') return '';
    const n = value as Record<string, unknown>;
    return [typeof n.text === 'string' ? n.text : '',
      Array.isArray(n.children) ? n.children.map(plain).join(' ') : '', plain(n.root)].join(' ');
  };
  const fold = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd').toLocaleLowerCase('vi').replace(/\s+/g, ' ').trim();
  let cursor = 0;
  while (true) {
    const result = await db.execute(sql`SELECT id, title, excerpt, body FROM posts WHERE id > ${cursor} ORDER BY id LIMIT 100`);
    if (!result.rows.length) break;
    for (const row of result.rows) {
      const text = fold([String(row.title ?? ''), String(row.excerpt ?? ''), plain(row.body)].join(' '));
      await db.execute(sql`UPDATE posts SET search_text = ${text} WHERE id = ${row.id}`);
      cursor = Number(row.id);
    }
  }
  cursor = 0;
  while (true) {
    const result = await db.execute(sql`SELECT id, version_title AS title, version_excerpt AS excerpt, version_body AS body FROM _posts_v WHERE id > ${cursor} ORDER BY id LIMIT 100`);
    if (!result.rows.length) break;
    for (const row of result.rows) {
      const text = fold([String(row.title ?? ''), String(row.excerpt ?? ''), plain(row.body)].join(' '));
      await db.execute(sql`UPDATE _posts_v SET version_search_text = ${text} WHERE id = ${row.id}`);
      cursor = Number(row.id);
    }
  }
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects_evidence" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_version_evidence" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_profile_interests" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_profile_approved_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_profile" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_profile_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_profile_v_version_interests" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_profile_v_version_approved_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_profile_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_profile_v_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "projects_evidence" CASCADE;
  DROP TABLE "projects" CASCADE;
  DROP TABLE "_projects_v_version_evidence" CASCADE;
  DROP TABLE "_projects_v" CASCADE;
  DROP TABLE "site_profile_interests" CASCADE;
  DROP TABLE "site_profile_approved_links" CASCADE;
  DROP TABLE "site_profile" CASCADE;
  DROP TABLE "site_profile_rels" CASCADE;
  DROP TABLE "_site_profile_v_version_interests" CASCADE;
  DROP TABLE "_site_profile_v_version_approved_links" CASCADE;
  DROP TABLE "_site_profile_v" CASCADE;
  DROP TABLE "_site_profile_v_rels" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_projects_fk";
  
  DROP INDEX "payload_locked_documents_rels_projects_id_idx";
  ALTER TABLE "posts" DROP COLUMN "published_at";
  ALTER TABLE "posts" DROP COLUMN "public_updated_at";
  ALTER TABLE "posts" DROP COLUMN "search_text";
  ALTER TABLE "_posts_v" DROP COLUMN "version_published_at";
  ALTER TABLE "_posts_v" DROP COLUMN "version_public_updated_at";
  ALTER TABLE "_posts_v" DROP COLUMN "version_search_text";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "projects_id";
  DROP TYPE "public"."enum_projects_status";
  DROP TYPE "public"."enum__projects_v_version_status";
  DROP TYPE "public"."enum_site_profile_status";
  DROP TYPE "public"."enum__site_profile_v_version_status";`)
}
