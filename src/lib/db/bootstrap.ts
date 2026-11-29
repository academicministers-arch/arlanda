
import path from "node:path";
import { count, eq, lt, sql } from "drizzle-orm";
import { migrate } from "drizzle-orm/libsql/migrator";
import { db } from "./client";
import { forms, formVersions, formQuestions, settings, supportConversations } from "./schema";
import { SEED_FORMS_VERSION, STARTER_FORMS } from "./seed-data";
import { uid } from "@/lib/utils";

async function flag(key: string) { return (await db.select().from(settings).where(eq(settings.key, key)).limit(1))[0]; }
const setFlag = (key: string) => db.insert(settings).values({ key, value: "1" }).onConflictDoNothing();

export async function insertVersionQuestions(versionId: string, questions: import("@/lib/forms/types").QDef[]) {
  if (!questions.length) return;
  await db.insert(formQuestions).values(questions.map((q, i) => ({
    id: uid(), versionId, key: q.key, position: i, type: q.type, label: q.label, description: q.description ?? null,
    required: q.required, category: q.category ?? null, isOverall: q.isOverall, config: JSON.stringify(q.config ?? {}),
  })));
}

/** Runs on server start: applies migrations (never destructive), seeds first-run content once, prunes old chats. */
export async function bootstrap() {
  await migrate(db, { migrationsFolder: path.join(process.cwd(), "drizzle") });

  // Starter forms — only the very first time, so an admin can later change or delete them freely.
  if (!(await flag("forms_seeded"))) {
    const [{ n }] = await db.select({ n: count() }).from(forms);
    if (n === 0) {
      for (const kind of ["accommodation"] as const) {
        const def = STARTER_FORMS[kind];
        const formId = uid(), versionId = uid();
        await db.insert(forms).values({ id: formId, kind, title: def.title, publishedVersionId: null });
        await db.insert(formVersions).values({ id: versionId, formId, versionNumber: 1, status: "published", intro: def.intro, publishedAt: new Date(), publishedBy: "system" });
        await insertVersionQuestions(versionId, def.questions);
        await db.update(forms).set({ publishedVersionId: versionId }).where(eq(forms.id, formId));
      }
    }
    await setFlag("forms_seeded");
    await db.insert(settings).values({ key: "forms_seed_version", value: String(SEED_FORMS_VERSION) }).onConflictDoNothing();
  }

  // Upgrade forms still on the untouched system-made starter version to the current questionnaire.
  // Forms an admin has published or edited (publishedBy is a person's name) are never touched.
  if (Number((await flag("forms_seed_version"))?.value ?? 1) < SEED_FORMS_VERSION) {
    for (const kind of ["accommodation"] as const) {
      const [form] = await db.select().from(forms).where(eq(forms.kind, kind)).limit(1);
      if (!form || !form.publishedVersionId) continue;
      const [cur] = await db.select().from(formVersions).where(eq(formVersions.id, form.publishedVersionId));
      if (!cur || cur.publishedBy !== "system") continue;
      const def = STARTER_FORMS[kind];
      const [{ m }] = await db.select({ m: sql<number>`coalesce(max(${formVersions.versionNumber}),0)` }).from(formVersions).where(eq(formVersions.formId, form.id));
      const versionId = uid();
      await db.insert(formVersions).values({ id: versionId, formId: form.id, versionNumber: Number(m) + 1, status: "published", intro: def.intro, publishedAt: new Date(), publishedBy: "system-update" });
      await insertVersionQuestions(versionId, def.questions);
      await db.update(formVersions).set({ status: "archived" }).where(eq(formVersions.id, cur.id));
      await db.update(forms).set({ publishedVersionId: versionId, title: def.title, updatedAt: new Date() }).where(eq(forms.id, form.id));
    }
    await db.insert(settings).values({ key: "forms_seed_version", value: String(SEED_FORMS_VERSION) }).onConflictDoUpdate({ target: settings.key, set: { value: String(SEED_FORMS_VERSION), updatedAt: new Date() } });
  }

  // Data retention: support chats older than 90 days are deleted.
  await db.delete(supportConversations).where(lt(supportConversations.updatedAt, new Date(Date.now() - 90 * 86400_000)));
}
