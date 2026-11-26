import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_spaces_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__spaces_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "posts_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"spaces_id" integer
  );
  
  CREATE TABLE "_posts_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"spaces_id" integer
  );
  
  CREATE TABLE "projects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"spaces_id" integer
  );
  
  CREATE TABLE "_projects_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"spaces_id" integer
  );
  
  CREATE TABLE "spaces" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"introduction" varchar,
  	"body" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_spaces_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_spaces_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_introduction" varchar,
  	"version_body" jsonb,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__spaces_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "spaces_id" integer;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_spaces_fk" FOREIGN KEY ("spaces_id") REFERENCES "public"."spaces"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_spaces_fk" FOREIGN KEY ("spaces_id") REFERENCES "public"."spaces"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_spaces_fk" FOREIGN KEY ("spaces_id") REFERENCES "public"."spaces"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_spaces_fk" FOREIGN KEY ("spaces_id") REFERENCES "public"."spaces"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_spaces_v" ADD CONSTRAINT "_spaces_v_parent_id_spaces_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."spaces"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "posts_rels_order_idx" ON "posts_rels" USING btree ("order");
  CREATE INDEX "posts_rels_parent_idx" ON "posts_rels" USING btree ("parent_id");
  CREATE INDEX "posts_rels_path_idx" ON "posts_rels" USING btree ("path");
  CREATE INDEX "posts_rels_spaces_id_idx" ON "posts_rels" USING btree ("spaces_id");
  CREATE INDEX "_posts_v_rels_order_idx" ON "_posts_v_rels" USING btree ("order");
  CREATE INDEX "_posts_v_rels_parent_idx" ON "_posts_v_rels" USING btree ("parent_id");
  CREATE INDEX "_posts_v_rels_path_idx" ON "_posts_v_rels" USING btree ("path");
  CREATE INDEX "_posts_v_rels_spaces_id_idx" ON "_posts_v_rels" USING btree ("spaces_id");
  CREATE INDEX "projects_rels_order_idx" ON "projects_rels" USING btree ("order");
  CREATE INDEX "projects_rels_parent_idx" ON "projects_rels" USING btree ("parent_id");
  CREATE INDEX "projects_rels_path_idx" ON "projects_rels" USING btree ("path");
  CREATE INDEX "projects_rels_spaces_id_idx" ON "projects_rels" USING btree ("spaces_id");
  CREATE INDEX "_projects_v_rels_order_idx" ON "_projects_v_rels" USING btree ("order");
  CREATE INDEX "_projects_v_rels_parent_idx" ON "_projects_v_rels" USING btree ("parent_id");
  CREATE INDEX "_projects_v_rels_path_idx" ON "_projects_v_rels" USING btree ("path");
  CREATE INDEX "_projects_v_rels_spaces_id_idx" ON "_projects_v_rels" USING btree ("spaces_id");
  CREATE UNIQUE INDEX "spaces_slug_idx" ON "spaces" USING btree ("slug");
  CREATE INDEX "spaces_updated_at_idx" ON "spaces" USING btree ("updated_at");
  CREATE INDEX "spaces_created_at_idx" ON "spaces" USING btree ("created_at");
  CREATE INDEX "spaces__status_idx" ON "spaces" USING btree ("_status");
  CREATE INDEX "_spaces_v_parent_idx" ON "_spaces_v" USING btree ("parent_id");
  CREATE INDEX "_spaces_v_version_version_slug_idx" ON "_spaces_v" USING btree ("version_slug");
  CREATE INDEX "_spaces_v_version_version_updated_at_idx" ON "_spaces_v" USING btree ("version_updated_at");
  CREATE INDEX "_spaces_v_version_version_created_at_idx" ON "_spaces_v" USING btree ("version_created_at");
  CREATE INDEX "_spaces_v_version_version__status_idx" ON "_spaces_v" USING btree ("version__status");
  CREATE INDEX "_spaces_v_created_at_idx" ON "_spaces_v" USING btree ("created_at");
  CREATE INDEX "_spaces_v_updated_at_idx" ON "_spaces_v" USING btree ("updated_at");
  CREATE INDEX "_spaces_v_latest_idx" ON "_spaces_v" USING btree ("latest");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_spaces_fk" FOREIGN KEY ("spaces_id") REFERENCES "public"."spaces"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_spaces_id_idx" ON "payload_locked_documents_rels" USING btree ("spaces_id");
  ALTER TABLE "posts_rels" ENABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_rels" ENABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_rels" ENABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_rels" ENABLE ROW LEVEL SECURITY;
  ALTER TABLE "spaces" ENABLE ROW LEVEL SECURITY;
  ALTER TABLE "_spaces_v" ENABLE ROW LEVEL SECURITY;
  REVOKE ALL ON TABLE "posts_rels", "_posts_v_rels", "projects_rels", "_projects_v_rels", "spaces", "_spaces_v" FROM PUBLIC, anon, authenticated;
  REVOKE ALL ON SEQUENCE "posts_rels_id_seq", "_posts_v_rels_id_seq", "projects_rels_id_seq", "_projects_v_rels_id_seq", "spaces_id_seq", "_spaces_v_id_seq" FROM PUBLIC, anon, authenticated;`)

  // Khởi tạo một lần bằng native API, cùng transaction migration; không chạy lại khi deploy web.
  const initialSpaces = [
    { slug: 'phat-trien-phan-mem', title: 'Phát triển phần mềm', introduction: 'Các dự án phần mềm, cách làm và những điều mình học được trong quá trình phát triển.' },
    { slug: 'quan-tri-rui-ro-tai-chinh', title: 'Quản trị rủi ro tài chính', introduction: 'Những góc nhìn về tài chính, quản trị rủi ro và các trải nghiệm mình muốn chia sẻ.' },
    { slug: 'phat-trien-con-nguoi', title: 'Phát triển con người', introduction: 'Ghi chép về việc học, trải nghiệm và sự phát triển của bản thân.' },
  ];
  for (const data of initialSpaces) {
    await payload.create({ collection: 'spaces', overrideAccess: true, req, data: { ...data, _status: 'published' } });
  }

  // Chỉ thêm phân loại đã đối chiếu nội dung, không sửa body/slug/ngày hoặc publish bản nháp cũ.
  await db.execute(sql`
    INSERT INTO "projects_rels" ("order", "parent_id", "path", "spaces_id")
      SELECT 1,p.id,'spaces',s.id FROM projects p CROSS JOIN spaces s
      WHERE p.id=22 AND p.slug='fido' AND s.slug='phat-trien-phan-mem';
    INSERT INTO "_projects_v_rels" ("order", "parent_id", "path", "spaces_id")
      SELECT 1,v.id,'version.spaces',s.id FROM _projects_v v JOIN projects p ON p.id=v.parent_id CROSS JOIN spaces s
      WHERE p.id=22 AND p.slug='fido' AND s.slug='phat-trien-phan-mem';
    INSERT INTO "posts_rels" ("order", "parent_id", "path", "spaces_id")
      SELECT CASE WHEN s.slug='phat-trien-phan-mem' THEN 1 ELSE 2 END,p.id,'spaces',s.id FROM posts p CROSS JOIN spaces s
      WHERE p.id=9 AND p.slug='Sinh viên ' AND p.title='Sinh viên cần đầu tư vào gì trong thời loạn AI'
        AND s.slug IN ('phat-trien-phan-mem','phat-trien-con-nguoi');
    INSERT INTO "_posts_v_rels" ("order", "parent_id", "path", "spaces_id")
      SELECT CASE WHEN s.slug='phat-trien-phan-mem' THEN 1 ELSE 2 END,v.id,'version.spaces',s.id
      FROM _posts_v v JOIN posts p ON p.id=v.parent_id CROSS JOIN spaces s
      WHERE p.id=9 AND p.slug='Sinh viên ' AND p.title='Sinh viên cần đầu tư vào gì trong thời loạn AI'
        AND s.slug IN ('phat-trien-phan-mem','phat-trien-con-nguoi');`)
}

// Không chạy down trên kho nội dung đã biên tập; rollback code có thể giữ schema bổ sung.
export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_spaces_fk";
    DROP INDEX "payload_locked_documents_rels_spaces_id_idx";
    ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "spaces_id";
    DROP TABLE "posts_rels", "_posts_v_rels", "projects_rels", "_projects_v_rels", "_spaces_v", "spaces";
    DROP TYPE "public"."enum_spaces_status";
    DROP TYPE "public"."enum__spaces_v_version_status";`)
}
