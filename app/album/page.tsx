import { AlbumGallery } from "@/components/AlbumGallery";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { getAlbumPhotos } from "@/lib/notion";

export const revalidate = 300;

export default async function AlbumPage() {
  const photos = await getAlbumPhotos();

  return (
    <>
      <PageHeader active="album" title="Album" />
      <main className="album-page">
        <AlbumGallery photos={photos} />
      </main>
      <Footer />
    </>
  );
}
