"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProductGallery({
  name,
  images,
}: {
  name: string;
  images: string[];
}) {
  const [active, setActive] = useState(0);

  return (
    <div className="md:sticky md:top-[100px]">
      <div className="relative aspect-square overflow-hidden rounded-2xl border border-rule bg-cream-warm">
        <Image src={images[active]} alt={name} fill sizes="(max-width: 900px) 100vw, 45vw" className="object-cover" />
      </div>
      <div className="mt-3 flex gap-2.5">
        {images.map((src, i) => (
          <button
            key={src + i}
            onClick={() => setActive(i)}
            className={`relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-[10px] border-2 bg-cream-warm ${
              active === i ? "border-green" : "border-transparent"
            }`}
          >
            <Image src={src} alt="" fill sizes="72px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
