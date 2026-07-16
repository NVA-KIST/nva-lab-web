import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { getSiteContent } from "@/lib/notion";

export const revalidate = 300;

export default async function ContactPage() {
  const { contact } = await getSiteContent();

  return (
    <>
      <PageHeader active="contact" title="Contact" />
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
