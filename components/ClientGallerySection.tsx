"use client";

import { ScrollStoryFrame } from "@/components/portfolio/ScrollStoryFrame";
import { CinematicGallerySequence } from "@/components/portfolio/CinematicGallerySequence";

interface ImageRecord {
  id: string;
  url: string;
  albumName?: string | null;
  createdAt: string;
}

interface ClientGallerySectionProps {
  grouped: Record<string, ImageRecord[]>;
}

export default function ClientGallerySection({
  grouped,
}: ClientGallerySectionProps) {
  return (
    <div className='space-y-12'>
      {Object.entries(grouped).map(([album, imgs], index) => (
        <section key={album} className='cinematic-gallery-album scroll-mt-20'>
          <ScrollStoryFrame className='cinematic-gallery-album-heading'>
            <div className='cinematic-gallery-album-title'>
              <p className='cinematic-overline'>Exhibition / {String(imgs.length).padStart(2, '0')} frames</p>
              <h2>{album}</h2>
            </div>
            <span className='cinematic-gallery-album-mark' aria-hidden='true' />
          </ScrollStoryFrame>
          <CinematicGallerySequence albumName={album} chapterNumber={String(index + 2).padStart(2, '0')} images={imgs} />
        </section>
      ))}
    </div>
  );
}
