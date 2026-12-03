import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { getSiteContent } from "@/lib/notion";


export default async function ContactPage() {
  const { contact, faq } = await getSiteContent();

  return (
    <>
      <PageHeader active="contact" title="FAQ & Contact" />
      {faq.length > 0 ? (
        <section className="faq-page">
          <div className="section-label">FAQ</div>
          {faq.map((section) => (
            <article className="faq-item" key={section.title}>
              <h3>{section.title}</h3>
              {section.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </article>
          ))}
        </section>
      ) : null}
      <main className="contact-page">
        <section>
          <div className="section-label">Address</div>
          <p>
            {contact.address.split("\n").map((line) => (
              <span key={line}>
                {line}
                <br />
              </span>
            ))}
          </p>
          <div className="contact-map placeholder">map</div>
        </section>

        <section>
          <div className="section-label">Lab Director</div>
          <h3>{contact.directorName}</h3>
          <div className="contact-muted">{contact.directorRole}</div>
          <a href={`mailto:${contact.directorEmail}`}>{contact.directorEmail}</a>
        </section>
      </main>
      <Footer />
    </>
  );
}
