import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { getMembers } from "@/lib/notion";
import type { MemberCategory } from "@/lib/types";

export const revalidate = 300;

const groups: { key: MemberCategory; label: string }[] = [
  { key: "MS-PhD", label: "MS-Ph.D. Combined" },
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
                  <article className="student-card" key={member.id}>
                    {member.photoUrl ? (
                      <img className="student-photo" src={member.photoUrl} alt={member.name} />
                    ) : (
                      <div className="student-photo placeholder">photo</div>
                    )}
                    <h3>
                      {member.name}
                      {member.koreanName ? <span>{member.koreanName}</span> : null}
                    </h3>
                    {member.degree ? <div className="student-degree">{member.degree}</div> : null}
                    {member.email ? (
                      <a className="student-email" href={`mailto:${member.email}`}>
                        {member.email}
                      </a>
                    ) : null}
                    <div className="student-tags">
                      {member.interests.map((interest) => (
                        <span className="tag" key={interest}>
                          {interest}
                        </span>
                      ))}
                    </div>
                  </article>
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
