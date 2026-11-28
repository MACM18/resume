"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";

interface Props {
  albums: string[];
  selected: string;
}

export default function AlbumSelector({ albums, selected }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const pathname = usePathname();
  const handleChange = (alb: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (alb && alb !== "All") {
      params.set("album", alb);
    } else {
      params.delete("album");
    }
    router.replace(`${pathname}?${params.toString()}`);
  };

  return (
    <nav className='cinematic-album-selector' aria-label='Choose a photo collection'>
      <p>Browse the archive</p>
      <div className='cinematic-album-selector-list'>
        {["All", ...albums].map((album, index) => (
          <button
            key={album}
            type='button'
            className={selected === album ? 'is-active' : ''}
            aria-current={selected === album ? 'page' : undefined}
            onClick={() => handleChange(album)}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>{album === 'All' ? 'All frames' : album}
          </button>
        ))}
      </div>
    </nav>
  );
}
