import Image from "next/image";
import { Maximize2 } from "lucide-react";
import type { MapImg } from "@/lib/maps";

export default function MapFigure({ img, label, of }: { img: MapImg; label: string; of: string }) {
  const name = img.label ?? label;
  const href = img.full ?? img.src;
  const hint = href.endsWith(".pdf")
    ? "tap for the full survey (PDF)"
    : "tap to enlarge";
  return (
    <figure>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block overflow-hidden rounded-2xl border border-ink/10 bg-white p-4 shadow-[0_1px_0_rgba(33,24,20,0.05)] transition-shadow duration-500 hover:shadow-[0_24px_60px_-30px_rgba(33,24,20,0.3)]"
      >
        <Image
          src={img.src}
          alt={`${name} for ${of}`}
          width={img.w}
          height={img.h}
          sizes="(max-width: 1024px) 100vw, 560px"
          className="mx-auto h-auto w-full"
        />
        <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-ink/80 px-3 py-1 text-[10px] tracking-luxe uppercase text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <Maximize2 className="h-3 w-3" aria-hidden /> Enlarge
        </span>
      </a>
      <figcaption className="mt-3 text-center text-xs tracking-wide-2 uppercase text-taupe">
        {name} · {hint}
      </figcaption>
    </figure>
  );
}
