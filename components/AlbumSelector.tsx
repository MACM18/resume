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
    <nav className='personal-gallery-selector' aria-label='Choose a photo collection'>
      <p>Choose a collection</p>
      <div className='personal-gallery-selector-list'>
        {["All", ...albums].map((album, index) => (
          <button
            key={album}
            type='button'
            className={selected === album ? 'is-active' : ''}
            aria-pressed={selected === album}
            onClick={() => handleChange(album)}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>{album === 'All' ? 'Everything' : album}
          </button>
        ))}
      </div>
    </nav>
  );
}
