"use client";

import { GalleryLightbox } from "@/components/GalleryLightbox";

interface ImageRecord {
  id: string;
  url: string;
  albumName?: string | null;
  createdAt: string;
}

interface ClientGallerySectionProps {
  grouped: Record<string, ImageRecord[]>;
  ownerName: string;
}

export default function ClientGallerySection({
  grouped,
  ownerName,
}: ClientGallerySectionProps) {
  return (
    <div className="personal-gallery-collections">
      {Object.entries(grouped).map(([album, images], albumIndex) => (
        <section key={album} className="personal-gallery-collection" aria-labelledby={`gallery-album-${albumIndex}`}>
          <div className="personal-gallery-collection-heading">
            <div>
              <p className="personal-gallery-collection-index">Collection {String(albumIndex + 1).padStart(2, "0")}</p>
              <h3 id={`gallery-album-${albumIndex}`}>{album}</h3>
            </div>
            <span>{String(images.length).padStart(2, "0")} frames</span>
          </div>
          <div className="personal-gallery-grid">
            {images.map((image, imageIndex) => (
              <figure key={image.id} className="personal-gallery-photo">
                <GalleryLightbox
                  images={images}
                  initialIndex={imageIndex}
                  albumName={album}
                  ownerName={ownerName}
                />
                <figcaption>
                  <span>{String(imageIndex + 1).padStart(2, "0")}</span>
                  <span>{ownerName}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
