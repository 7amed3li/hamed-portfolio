"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { variantSrcSet, variantUrl } from "@/lib/image-variants";

type LiteYouTubeEmbedProps = {
  videoId: string;
  title: string;
  playLabel: string;
  posterUrl: string;
  posterAlt?: string;
};

export default function LiteYouTubeEmbed({
  videoId,
  title,
  playLabel,
  posterUrl,
  posterAlt = "",
}: LiteYouTubeEmbedProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isWarm, setIsWarm] = useState(false);

  const warmConnection = () => setIsWarm(true);

  if (isPlaying) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="absolute inset-0 h-full w-full border-0"
      />
    );
  }

  return (
    <>
      {isWarm ? (
        <>
          <link rel="preconnect" href="https://www.youtube-nocookie.com" />
          <link rel="preconnect" href="https://www.google.com" />
        </>
      ) : null}
      <button
        type="button"
        onClick={() => setIsPlaying(true)}
        onPointerEnter={warmConnection}
        onFocus={warmConnection}
        aria-label={playLabel}
        className="group absolute inset-0 h-full w-full cursor-pointer overflow-hidden bg-black text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        {/* The thumbnail is only a facade. YouTube itself loads after a click. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={variantUrl(posterUrl, 640)}
          srcSet={variantSrcSet(posterUrl)}
          sizes="(max-width: 768px) 90vw, 340px"
          alt={posterAlt}
          width={720}
          height={1280}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover opacity-90 transition duration-300 group-hover:scale-[1.02] group-hover:opacity-100"
        />
        <span className="absolute inset-0 bg-black/15 transition-colors group-hover:bg-black/5" />
        <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/75 text-white shadow-2xl ring-1 ring-white/40 transition-transform group-hover:scale-105">
          <Play className="ms-1 h-7 w-7 fill-current" aria-hidden="true" />
        </span>
        <span className="sr-only">{playLabel}</span>
      </button>
    </>
  );
}
