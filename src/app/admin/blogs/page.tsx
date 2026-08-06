import { readDb } from "@/lib/db";
import BlogCrud from "./BlogCrud";

export const dynamic = "force-dynamic";

export default async function AdminBlogsPage() {
  const db = await readDb();
  const blogs = (db.blogs || []).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <div className="space-y-6 font-sans">
      <div>
        <h1 className="font-serif text-3xl text-slate-950 dark:text-white font-bold">Blog Manager</h1>
        <p className="text-slate-950 dark:text-white dark:text-slate-200 text-sm mt-1">
          Write and publish articles about silk heritage, weaving stories, and new collections. Blogs appear on the homepage and at <span className="font-mono text-primary">/blogs</span>.
        </p>
      </div>
      <BlogCrud initialBlogs={blogs} />
    </div>
  );
}
