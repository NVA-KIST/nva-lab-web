import { PublicationsBrowser } from "@/components/PublicationsBrowser";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { getPublications } from "@/lib/notion";


export default async function PublicationsPage() {
  const publications = await getPublications();

  return (
    <>
      <PageHeader active="publications" title="Publications" />
      <main className="publications-page">
        <PublicationsBrowser publications={publications} />
      </main>
      <Footer />
    </>
  );
}
