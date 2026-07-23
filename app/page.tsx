import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroCanvas } from "@/components/HeroCanvas";
import { Reveal } from "@/components/Reveal";
import { getNews, getSiteContent } from "@/lib/notion";

export const revalidate = 300;

function formatNewsDate(date: string) {
  const value = new Date(date);
  if (Number.isNaN(value.getTime())) return date;
  return `${value.getFullYear()}.${String(value.getMonth() + 1).padStart(2, "0")}`;
}

export default async function HomePage() {
  const [news, siteContent] = await Promise.all([getNews(), getSiteContent()]);

  return (
    <>
      <section className="home-hero">
        <HeroCanvas />
        <Header active="home" />
        <div className="home-hero-copy">
          <div className="hero-kicker">
            KIST - Intelligence & Interaction{" "}
            <span className="hero-kicker-keep">Research Center</span>
          </div>
          <h1>
            <span className="hero-accent hero-accent-n">N</span>eural{" "}
            <span className="hero-accent hero-accent-v">V</span>ision
            <br />
            <span className="hero-accent hero-accent-a">A</span>lgorithm Lab
          </h1>
          <p>
            Computer vision and artificial intelligence research, from 3D perception to vision-language reasoning -
            building systems that see and understand the world.
          </p>
        </div>
      </section>

      <Reveal
        id="about"
        className="about-section"
        style={{ padding: "100px 56px", maxWidth: 820, margin: "0 auto", scrollMarginTop: 20 }}
      >
        <div className="section-label" style={{ marginBottom: 20, textAlign: "center" }}>
          About Us
        </div>
        <p>{siteContent.about.body}</p>
      </Reveal>

      <Reveal className="research-section container">
        <div style={{ marginBottom: 36 }}>
          <div className="section-label">Research Areas</div>
        </div>
        <div
          className="research-grid"
          style={
            {
              "--research-columns": Math.min(siteContent.researchAreas.length, 4),
              "--research-tablet-columns": Math.min(siteContent.researchAreas.length, 2)
            } as React.CSSProperties
          }
        >
          {siteContent.researchAreas.map(({ id, title, body, tone }) => (
            <article className="research-card" key={id}>
              <div className={`research-mark ${tone}`} />
              <h3>{title}</h3>
              {body ? <p>{body}</p> : null}
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal className="news-section container">
        <div style={{ marginBottom: 36 }}>
          <div className="section-label">News</div>
        </div>
        <div className="news-list">
          {news.slice(0, 5).map((item) => (
            <div className="news-row" key={item.id}>
              <div className="news-date">{formatNewsDate(item.date)}</div>
              {item.link ? (
                <a className="news-title" href={item.link}>
                  {item.headline}
                </a>
              ) : (
                <div className="news-title">{item.headline}</div>
              )}
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <Footer />
      </Reveal>
    </>
  );
}
