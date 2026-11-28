import { headers } from "next/headers";
import type { Metadata } from "next";
import { getProfileDataServer } from "@/lib/profile.server";
import {
  listGalleryImagesForUser,
  listGalleryAlbums,
} from "@/lib/gallery.server";
import { normalizeDomain } from "@/lib/utils";
import AlbumSelector from "@/components/AlbumSelector";
import ClientGallerySection from "@/components/ClientGallerySection";
import { CinematicArtwork } from "@/components/portfolio/CinematicArtwork";
import { CinematicOpeningFrame } from "@/components/portfolio/CinematicOpeningFrame";
import { CinematicChapterRail } from "@/components/portfolio/CinematicChapterRail";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Visual archive",
  robots: { index: false, follow: false },
};

type GalleryPageProps = {
  searchParams?: Promise<{ album?: string } | undefined>;
};

export default async function GalleryPage(props: GalleryPageProps) {
  // Next.js warns if we access searchParams properties synchronously; await the promise before using.
  const searchParams = await props.searchParams;
  const selectedAlbumParam = searchParams?.album;
  // Determine current host/domain and look up user/profile
  const hdr = await headers();
  const host = hdr.get("host") ?? "";
  const domain = normalizeDomain(host);
  interface ImageRecord {
    id: string;
    url: string;
    albumName?: string | null;
    createdAt: string;
  }

  let images: ImageRecord[] = [];
  let albums: string[] = [];
  const selectedAlbum: string | null = selectedAlbumParam || null;

  if (domain) {
    const profile = await getProfileDataServer(domain);
    if (profile && profile.user_id) {
      // fetch available album names
      albums = (await listGalleryAlbums(profile.user_id)) || [];
      // fetch records directly from DB
      const records = await listGalleryImagesForUser(profile.user_id);
      images = records.map((r) => ({
        id: r.id,
        url: r.url,
        albumName: r.albumName || null,
        createdAt: r.createdAt.toISOString(),
      }));
      if (selectedAlbum && selectedAlbum !== "All") {
        images = images.filter(
          (i) => (i.albumName || "No Album") === selectedAlbum,
        );
      }
    }
  }

  // group by album name
  const grouped: Record<string, typeof images> = {};
  images.forEach((img) => {
    const key = img.albumName || "No Album";
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(img);
  });

  return (
    <main className='portfolio-page cinematic-gallery-page relative min-h-screen pb-20'>
      <CinematicChapterRail chapters={[["intro", "Opening"], ["archive", "Archive"], ["ending", "End credits"]]} />
      <section id='intro' data-chapter='intro' className='cinematic-gallery-opening relative isolate flex min-h-[100svh] items-end overflow-hidden px-6 pb-16 pt-32 md:px-16 md:pb-20'>
        <CinematicArtwork variant='work' className='cinematic-gallery-art' />
        <div aria-hidden='true' className='cinematic-gallery-shade' />
        <CinematicOpeningFrame className='relative z-10 mx-auto w-full max-w-[1700px]'>
          <p className='cinematic-overline'><span>01</span> The visual archive</p>
          <h1 className='cinematic-gallery-title'>Images, held<br />in time.</h1>
          <p className='cinematic-gallery-count'>{images.length} photograph{images.length !== 1 ? "s" : ""} <i>·</i> {Object.keys(grouped).length} album{Object.keys(grouped).length !== 1 ? "s" : ""}</p>
        </CinematicOpeningFrame>
      </section>

      {/* Content Section */}
      <section id='archive' data-chapter='archive' className='cinematic-gallery-content px-6 pb-20 md:px-16'>
        <div className='mx-auto max-w-[1700px]'>
          {images.length === 0 ? (
            <div className='text-center py-12'>
              <p className='text-foreground/60 mb-4'>
                No photos have been uploaded yet.
              </p>
              <p className='text-sm text-foreground/40'>Come back soon!</p>
            </div>
          ) : (
            <>
              {/* album selector */}
              <div className='cinematic-gallery-filter'>
                <AlbumSelector
                  albums={albums}
                  selected={selectedAlbum || "All"}
                />
              </div>
              <ClientGallerySection grouped={grouped} />
            </>
          )}
        </div>
      </section>
      <footer id='ending' data-chapter='ending' className='cinematic-projects-footer'><span>End of the visual archive</span><a href='#intro'>Return to opening <span aria-hidden='true'>↑</span></a></footer>
    </main>
  );
}
