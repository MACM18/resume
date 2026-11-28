"use client";

import { GalleryLightbox } from "./GalleryLightbox";
import { ScrollStoryFrame } from "@/components/portfolio/ScrollStoryFrame";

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
      {Object.entries(grouped).map(([album, imgs]) => (
        <section key={album} className='scroll-mt-20'>
          {/* Album header */}
          <ScrollStoryFrame className='cinematic-gallery-album-heading'>
            <div className='cinematic-gallery-album-title'>
              <p className='cinematic-overline'>Album / {String(imgs.length).padStart(2, '0')} frames</p>
              <h2>{album}</h2>
            </div>
            <span className='cinematic-gallery-album-mark' aria-hidden='true' />
          </ScrollStoryFrame>

          {/* Image grid with lightbox */}
          <div className='cinematic-gallery-masonry'>
            {imgs.map((img, idx) => (
              <GalleryLightbox
                key={img.id}
                images={imgs}
                initialIndex={idx}
                albumName={album}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
