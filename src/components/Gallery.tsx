"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";

const images = Array.from({ length: 12 }, (_, i) => `/images/${i + 1}.jpg`);

export default function Gallery() {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const move = (step: number) => setIndex((i) => (i + step + images.length) % images.length);
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") move(-1);
    if (e.key === "ArrowRight") move(1);
  };

  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => open(i)}
            aria-label={`Open photo ${i + 1}`}
            className="relative aspect-square cursor-pointer overflow-hidden rounded-2xl"
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
              className="object-cover transition-transform duration-300 hover:scale-105"
            />
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        aria-label="Photo viewer"
        className="m-auto w-[min(92vw,900px)] rounded-2xl bg-coffee p-3 text-cream backdrop:bg-black/80"
      >
        <div className="relative h-[70vh]">
          <Image src={images[index]} alt={`Café photo ${index + 1}`} fill sizes="92vw" className="object-contain" />
        </div>
        <div className="mt-3 flex items-center justify-between">
          <button type="button" onClick={() => move(-1)} className="cursor-pointer px-3 py-2">← Prev</button>
          <button type="button" onClick={() => dialog.current?.close()} className="cursor-pointer px-3 py-2">Close</button>
          <button type="button" onClick={() => move(1)} className="cursor-pointer px-3 py-2">Next →</button>
        </div>
      </dialog>
    </>
  );
}