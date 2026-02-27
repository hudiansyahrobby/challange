"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { cn } from "@/lib/utils";

interface ImageCarouselProps {
  images: string[];
}

export default function ImageCarousel({ images }: ImageCarouselProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 3000, stopOnInteraction: true }),
  ]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setActiveImage(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
  }, [emblaApi, onSelect]);

  const scrollTo = useCallback(
    (index: number) => {
      if (!emblaApi) return;
      emblaApi.scrollTo(index);
    },
    [emblaApi],
  );

  return (
    <div className="flex flex-col gap-6">
      {/* Main Carousel */}
      <div
        className="overflow-hidden rounded-3xl bg-zinc-900 border border-zinc-800"
        ref={emblaRef}
      >
        <div className="flex">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative aspect-square min-w-0 flex-[0_0_100%] overflow-hidden"
            >
              <Image
                src={image}
                alt={`Product image ${index + 1}`}
                fill
                priority={index === 0}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain p-8 md:p-12 transition-transform duration-500 hover:scale-105"
                {...(index === 0
                  ? { fetchPriority: "high", loading: "eager" }
                  : {})}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Thumbnails */}
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => scrollTo(index)}
            aria-label={`Show image ${index + 1}`}
            aria-current={activeImage === index ? "true" : "false"}
            className={cn(
              "relative h-20 w-20 shrink-0 mt-2 overflow-hidden rounded-2xl bg-zinc-900 transition-all",
              activeImage === index
                ? "ring-2 ring-white ring-offset-2 ring-offset-black"
                : "opacity-60 hover:opacity-100",
              index === 0 ? "ml-2" : "",
            )}
          >
            <Image
              src={image}
              alt={`Thumbnail ${index + 1}`}
              fill
              sizes="80px"
              className="object-cover p-2"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
