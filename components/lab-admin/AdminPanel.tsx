"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type AdminPanelProps = {
  notionUrl: string;
};

export function AdminPanel({ notionUrl }: AdminPanelProps) {
  const router = useRouter();
  const [revalidateMessage, setRevalidateMessage] = useState("");
  const [revalidateLoading, setRevalidateLoading] = useState(false);
  const [logoutLoading, setLogoutLoading] = useState(false);

  async function handleRevalidate() {
    setRevalidateMessage("");
    setRevalidateLoading(true);

    try {
      const response = await fetch("/api/admin/revalidate", { method: "POST" });
      const data = (await response.json()) as { ok?: boolean; message?: string; revalidated?: string[] };

      if (!response.ok) {
        setRevalidateMessage(data.message ?? "Revalidation failed");
        return;
      }

      setRevalidateMessage(`Updated ${data.revalidated?.length ?? 0} pages.`);
    } catch {
      setRevalidateMessage("Revalidation failed");
    } finally {
      setRevalidateLoading(false);
    }
  }

  async function handleLogout() {
    setLogoutLoading(true);

    try {
      await fetch("/api/admin/logout", { method: "POST" });
      router.refresh();
    } finally {
      setLogoutLoading(false);
    }
  }

  return (
    <div className="lab-admin-panel">
      <section className="lab-admin-section">
        <h2>Publish changes</h2>
        <p className="lab-admin-muted">
          Notion edits appear on the site after cache refresh. Use this after updating content.
        </p>
        <button className="lab-admin-button" type="button" onClick={handleRevalidate} disabled={revalidateLoading}>
          {revalidateLoading ? "Updating…" : "Apply changes now"}
        </button>
        {revalidateMessage ? <p className="lab-admin-status">{revalidateMessage}</p> : null}
      </section>

      <section className="lab-admin-section">
        <h2>Notion CMS</h2>
        <a href={notionUrl} target="_blank" rel="noopener noreferrer">
          Open NVA Lab CMS
        </a>
      </section>

      <button className="lab-admin-button lab-admin-button-secondary" type="button" onClick={handleLogout} disabled={logoutLoading}>
        {logoutLoading ? "Signing out…" : "Sign out"}
      </button>
    </div>
  );
}
