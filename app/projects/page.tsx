import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { getProjects } from "@/lib/notion";

export const revalidate = 300;

export default async function ProjectsPage() {
  const projects = await getProjects();
  const years = [...new Set(projects.map((project) => project.year))];

  return (
    <>
      <PageHeader active="projects" title="Projects" />
      <main className="projects-page">
        {years.map((year) => (
          <section className="project-year" key={year}>
            <div className="section-label">{year}</div>
            <div className="project-list">
              {projects
                .filter((project) => project.year === year)
                .map((project) => (
                  <article className="project-card" key={project.id}>
                    {project.photoUrl ? (
                      <img className="project-photo" src={project.photoUrl} alt={project.title} />
                    ) : (
                      <div className="project-photo placeholder">project photo</div>
                    )}
                    <div>
                      <div className="project-tags">
                        {project.keywords.map((keyword, index) => (
                          <span className={`badge ${index % 3 === 1 ? "gold" : index % 3 === 2 ? "red" : "blue"}`} key={keyword}>
                            {keyword}
                          </span>
                        ))}
                      </div>
                      <h3>{project.title}</h3>
                      <div className="project-venue">{project.venue}</div>
                      <ul>
                        {project.description.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      {project.githubUrl ? (
                        <a className="project-link" href={project.githubUrl}>
                          View on GitHub
                        </a>
                      ) : null}
                    </div>
                  </article>
                ))}
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
