import { headers } from "next/headers";
import type { Metadata } from "next";
import Link from "next/link";
import { getProfileDataServer } from "@/lib/profile.server";
import {
  listGalleryImagesForUser,
  listGalleryAlbums,
} from "@/lib/gallery.server";
import { normalizeDomain } from "@/lib/utils";
import AlbumSelector from "@/components/AlbumSelector";
import ClientGallerySection from "@/components/ClientGallerySection";
import { GalleryLightbox } from "@/components/GalleryLightbox";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "A little more personal",
  description: "A personal photo collection by Chathura Madhushanka.",
  robots: { index: false, follow: false },
};

type GalleryPageProps = {
  searchParams?: Promise<{ album?: string } | undefined>;
};

export default async function GalleryPage(props: GalleryPageProps) {
  const searchParams = await props.searchParams;
  const selectedAlbumParam = searchParams?.album;
  const hdr = await headers();
  const domain = normalizeDomain(hdr.get("host") ?? "");
  const profile = domain ? await getProfileDataServer(domain) : null;
  const ownerName = profile?.full_name || "Chathura Madhushanka";

  type ImageRecord = {
    id: string;
    url: string;
    albumName?: string | null;
    createdAt: string;
  };

  let images: ImageRecord[] = [];
  let albums: string[] = [];
  if (profile?.user_id) {
    albums = (await listGalleryAlbums(profile.user_id)) || [];
    const records = await listGalleryImagesForUser(profile.user_id);
    images = records.map((record) => ({
      id: record.id,
      url: record.url,
      albumName: record.albumName || null,
      createdAt: record.createdAt.toISOString(),
    }));
  }

  const selectedAlbum = selectedAlbumParam || "All";
  const filteredImages = selectedAlbum === "All"
    ? images
    : images.filter((image) => (image.albumName || "No Album") === selectedAlbum);
  const grouped: Record<string, ImageRecord[]> = {};
  const galleryImages = filteredImages.slice(1);
  galleryImages.forEach((image) => {
    const album = image.albumName || "No Album";
    (grouped[album] ||= []).push(image);
  });
  const albumCount = new Set(images.map((image) => image.albumName || "No Album")).size;
  const intro = profile?.tagline?.trim() || "A few photographs and a little more of the person behind the work.";

  return (
    <main className="portfolio-page personal-gallery-page">
      <section className="personal-gallery-intro" aria-labelledby="gallery-title">
        <div className="personal-gallery-intro-inner">
          <div className="personal-gallery-heading">
            <div className="personal-gallery-title-block">
              <p className="personal-gallery-eyebrow"><span /> A little beyond the work</p>
              <h1 id="gallery-title">More than<br /><em>a profile.</em></h1>
              <div className="personal-gallery-intro-copy">
                <p>{intro}</p>
                <a href="#photos" className="personal-gallery-cta">Meet me in the frames <span aria-hidden="true">↓</span></a>
              </div>
            </div>
            {filteredImages[0] && (
              <figure className="personal-gallery-feature">
                <GalleryLightbox
                  images={filteredImages}
                  initialIndex={0}
                  albumName={selectedAlbum === "All" ? "Personal collection" : selectedAlbum}
                  ownerName={ownerName}
                  feature
                />
                <figcaption><span>01 <i>/</i> {String(filteredImages.length).padStart(2, "0")}</span><span>{ownerName}</span></figcaption>
              </figure>
            )}
          </div>

          <div className="personal-gallery-meta" aria-label={`${images.length} photographs in ${albumCount} collections`}>
            <span>{String(images.length).padStart(2, "0")} photographs</span>
            <span>{String(albumCount).padStart(2, "0")} collections</span>
            <span>{ownerName}</span>
          </div>
          <span className="personal-gallery-orbit personal-gallery-orbit-one" aria-hidden="true" />
          <span className="personal-gallery-orbit personal-gallery-orbit-two" aria-hidden="true" />
        </div>
      </section>

      <section id="photos" className="personal-gallery-archive" aria-label="Photo collections">
        <div className="personal-gallery-archive-inner">
          <div className="personal-gallery-section-heading">
            <div>
              <p className="personal-gallery-eyebrow"><span /> The photo journal</p>
              <h2>Life, in good light.</h2>
            </div>
            <p className="personal-gallery-section-note">A few moments, collected along the way.</p>
          </div>

          {images.length === 0 ? (
            <div className="personal-gallery-empty">
              <span aria-hidden="true">01</span>
              <p>No photographs here just yet.</p>
            </div>
          ) : (
            <>
              {albums.length > 0 && (
                <div className="personal-gallery-filters">
                  <AlbumSelector albums={albums} selected={selectedAlbum} />
                </div>
              )}
              {filteredImages.length === 0 ? (
                <div className="personal-gallery-empty">
                  <span aria-hidden="true">00</span>
                  <p>No photographs in this collection yet.</p>
                </div>
              ) : galleryImages.length > 0 ? (
                <ClientGallerySection grouped={grouped} ownerName={ownerName} />
              ) : <p className="personal-gallery-single-note">One good frame can say plenty.</p>}
            </>
          )}
        </div>
      </section>

      <footer className="personal-gallery-footer">
        <Link href="/" className="personal-gallery-footer-brand">MACM <span>Independent digital practice</span></Link>
        <a href="#gallery-title">Back to the beginning <span aria-hidden="true">↑</span></a>
      </footer>
    </main>
  );
}
