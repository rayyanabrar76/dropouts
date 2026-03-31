"use client";

import React, { useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";

// --- INLINE ANIMATION STYLES ---
const marqueeStyle = `
  @keyframes marquee-scroll {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
  .animate-marquee-infinite {
    display: flex;
    width: max-content;
    animation: marquee-scroll 30s linear infinite;
  }
`;

const SLIDES = [
  {
    id: 1,
    title: "Elevate Your Style",
    subtitle: "SPRING/SUMMER 2026",
    description: "Premium essentials for the modern wardrobe.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2000",
    buttonText: "Shop Collection",
    link: "/shop",
  },
  {
    id: 2,
    title: "The Denim Edit",
    subtitle: "NEW ARRIVALS",
    description: "Discover our most comfortable fit yet.",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=2000",
    buttonText: "Browse Denim",
    link: "/category/denim",
  },
  {
    id: 3,
    title: "Urban Techwear",
    subtitle: "LIMITED DROP",
    description: "Waterproof, breathable, and built for the city.",
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=80&w=2000",
    buttonText: "Shop Tech",
    link: "/category/outerwear",
  },
];

const MARQUEE_ITEMS = [
  "INCLUSIVE SIZING AVAILABLE",
  "NBECOME A VERIFIED RETAILER",
  "RESTOCK ALERT: THE SOVEREIGN WIDE LEG IS BACK",
  "LOW MINIMUMS",
];

const HeroSlider = () => {
  // Initialize Embla with Autoplay
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: false })
  ]);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: marqueeStyle }} />
      
      <section className="relative w-full overflow-hidden bg-neutral-950 group">
        {/* --- MAIN SLIDER --- */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {SLIDES.map((slide) => (
              <div key={slide.id} className="relative flex-[0_0_100%] min-w-0 h-[85vh] md:h-[90vh]">
                {/* Image stays natural (no blue tint) */}
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  priority={slide.id === 1}
                  className="object-cover opacity-75 transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Neutral Overlay for Text Legibility */}
                <div className="absolute inset-0 bg-linear-to-b from-black/20 via-transparent to-black/60" />

                <div className="relative z-10 flex h-full items-center justify-center px-6 text-center text-white">
                  <div className="max-w-4xl space-y-6">
                    <p className="text-xs font-bold uppercase tracking-[0.4em] text-neutral-300 md:text-sm">
                      {slide.subtitle}
                    </p>
                    <h1 className="text-5xl font-black uppercase md:text-8xl lg:text-9xl leading-[0.85] tracking-tighter">
                      {slide.title}
                    </h1>
                    <p className="text-base md:text-xl text-neutral-100 max-w-xl mx-auto font-light">
                      {slide.description}
                    </p>
                    <div className="pt-6">
                      <Link
                        href={slide.link}
                        className="inline-block rounded-full bg-white px-12 py-4 text-xs font-black uppercase tracking-widest text-black transition-all hover:bg-neutral-200 hover:scale-110 active:scale-95"
                      >
                        {slide.buttonText}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- NAVIGATION ARROWS --- */}
        <div className="absolute inset-x-6 top-1/2 z-20 flex -translate-y-1/2 justify-between pointer-events-none opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <button
            onClick={scrollPrev}
            className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md hover:bg-white/20 transition-all"
          >
            <ChevronLeft size={32} />
          </button>
          <button
            onClick={scrollNext}
            className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md hover:bg-white/20 transition-all"
          >
            <ChevronRight size={32} />
          </button>
        </div>

        {/* --- BLUE MARQUEE (BOTTOM SECTION) --- */}
        <div className="absolute bottom-0 left-0 w-full border-t border-blue-900 bg-blue-950/90 py-4 backdrop-blur-xl z-30 overflow-hidden">
          <div className="animate-marquee-infinite">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div key={idx} className="flex items-center">
                <span className="mx-8 text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-blue-100 whitespace-nowrap">
                  {item}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400/40" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSlider;