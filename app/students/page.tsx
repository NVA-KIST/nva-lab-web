import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { StudentCard } from "@/components/StudentCard";
import { getMembers } from "@/lib/notion";
import type { MemberCategory } from "@/lib/types";

export const revalidate = 300;

const groups: { key: MemberCategory; label: string }[] = [
  { key: "MS-PhD", label: "M.S.-Ph.D. Combined" },
  { key: "MS", label: "M.S." },
  { key: "Undergraduate", label: "Undergraduate" },
  { key: "Alumni", label: "Alumni" }
];

export default async function StudentsPage() {
  const members = (await getMembers()).filter((member) => member.category !== "Director");

  return (
    <>
      <PageHeader active="students" title="Students" />
      <main className="students-page">
        {groups.map((group) => {
          const items = members.filter((member) => member.category === group.key);
          if (!items.length) return null;

          return (
            <section className="student-section" key={group.key}>
              <div className="section-label">{group.label}</div>
              <div className="student-grid">
                {items.map((member) => (
                  <StudentCard key={member.id} member={member} />
                ))}
              </div>
            </section>
          );
        })}
      </main>
      <Footer />
    </>
  );
}
