import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { getMembers } from "@/lib/notion";

export const revalidate = 300;

export default async function DirectorPage() {
  const members = await getMembers();
  const director = members.find((member) => member.category === "Director") ?? members[0];

  return (
    <>
      <PageHeader active="director" title="Director" />
      <main className="director-layout">
        <aside>
          {director.photoUrl ? (
            <img className="director-photo" src={director.photoUrl} alt={director.name} />
          ) : (
            <div className="director-photo placeholder">photo</div>
          )}
          <h2>
            {director.name}
            {director.koreanName ? <span>{director.koreanName}</span> : null}
          </h2>
          <div className="director-role">{director.role ?? "Lab Director"}</div>
          <div className="director-contact">
            {director.email ? <a href={`mailto:${director.email}`}>{director.email}</a> : null}
            <br />
            {director.location ?? "KIST L8 Building"}
          </div>
        </aside>

        <div className="director-bio">
          {(director.bioSections ?? []).map((section) => (
            <section key={section.title}>
              <div className="section-label">{section.title}</div>
              <div className="bio-list">
                {section.items.map((item, index) => (
                  <div className="bio-row" key={`${section.title}-${index}`}>
                    {item.period ? <div className="bio-period">{item.period}</div> : null}
                    <div className="bio-text">
                      {item.text}
                      {item.detail ? <span>{item.detail}</span> : null}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}

        </div>
      </main>
      <Footer />
    </>
  );
}
