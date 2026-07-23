import { AdminPanel } from "@/components/lab-admin/AdminPanel";
import { LoginForm } from "@/components/lab-admin/LoginForm";
import { ADMIN_COOKIE_NAME, isValidSession } from "@/lib/admin-auth";
import { NOTION_CMS_URL } from "@/lib/notion-links";
import type { Metadata } from "next";
import { cookies } from "next/headers";

export const metadata: Metadata = {
  title: "Lab Admin",
  robots: {
    index: false,
    follow: false
  }
};

export default async function LabAdminPage() {
  const cookieStore = await cookies();
  const authenticated = isValidSession(cookieStore.get(ADMIN_COOKIE_NAME)?.value);

  return (
    <main className="lab-admin-page">
      <div className="lab-admin-container">
        <h1>Lab Admin</h1>
        {authenticated ? <AdminPanel notionUrl={NOTION_CMS_URL} /> : <LoginForm />}
      </div>
    </main>
  );
}
