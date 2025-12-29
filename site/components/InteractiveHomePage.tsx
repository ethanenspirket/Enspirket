"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { SiteConfig, MenuItem } from "@/lib/types";

type Props = {
  config: SiteConfig;
  menuItems: MenuItem[];
  previewItems: MenuItem[];
};

export default function InteractiveHomePage({ config, menuItems, previewItems }: Props) {
  const [scrollY, setScrollY] = useState(0);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set()); // Start with nothing visible
  const [mounted, setMounted] = useState(false);
  const [heroOpacity, setHeroOpacity] = useState(1);
  const [isScrollingDown, setIsScrollingDown] = useState(true);
  const lastScrollY = useRef(0);
  const isScrollingDownRef = useRef(true);
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    // Handle scroll for parallax and fade effects
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollingDown = currentScrollY > lastScrollY.current;
      setIsScrollingDown(scrollingDown);
      isScrollingDownRef.current = scrollingDown;
      lastScrollY.current = currentScrollY;
      
      const heroSection = sectionRefs.current["hero"];
      const heroBottom = heroSection ? heroSection.offsetHeight : 0;
      const isAboveHero = currentScrollY < heroBottom;
      
      // Only apply scroll effects when scrolling down
      if (scrollingDown) {
        setScrollY(currentScrollY);
        
        // Fade hero text as user scrolls down
        if (heroSection) {
          const rect = heroSection.getBoundingClientRect();
          const heroHeight = heroSection.offsetHeight;
          const scrollProgress = Math.max(0, Math.min(1, currentScrollY / (heroHeight * 0.5)));
          setHeroOpacity(1 - scrollProgress * 0.8); // Fade from 1 to 0.2
        }
      } else {
        // When scrolling up, reset effects
        setScrollY(0);
        setHeroOpacity(1);
        
        // Hide all sections below hero when scrolling up and above hero
        if (isAboveHero) {
          setVisibleSections((prev) => {
            const newSet = new Set<string>();
            // Keep only the hero section visible
            if (prev.has("hero")) {
              newSet.add("hero");
            }
            return newSet;
          });
        }
      }
    };

    // Use Intersection Observer for better performance and reliability
    const observerOptions = {
      root: null,
      rootMargin: "0px 0px -15% 0px", // Trigger when section is 15% from bottom of viewport
      threshold: 0.2 // Section must be 20% visible
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        const sectionId = entry.target.getAttribute("data-section-id");
        if (sectionId && entry.isIntersecting && entry.intersectionRatio >= 0.2) {
          // Only add to visible sections when scrolling down
          if (isScrollingDownRef.current) {
            setVisibleSections((prev) => {
              if (!prev.has(sectionId)) {
                return new Set(prev).add(sectionId);
              }
              return prev;
            });
          }
        }
      });
    };

    observerRef.current = new IntersectionObserver(observerCallback, observerOptions);

    // Observe all sections after a brief delay to ensure DOM is ready
    const timeoutId = setTimeout(() => {
      Object.entries(sectionRefs.current).forEach(([key, ref]) => {
        if (ref && observerRef.current) {
          observerRef.current.observe(ref);
        }
      });
      
      // Make hero visible after a short delay for animation effect
      setTimeout(() => {
        setVisibleSections((prev) => new Set(prev).add("hero"));
      }, 300);
    }, 100);

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("scroll", handleScroll);
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const parallaxOffset = isScrollingDown ? Math.min(scrollY * 0.3, 200) : 0;

  return (
    <div className="overflow-x-hidden">
      {/* Full-Screen Hero with Parallax */}
      <section 
        className="relative h-screen flex items-center justify-center overflow-hidden"
        ref={(el) => {
          sectionRefs.current["hero"] = el;
        }}
        data-section-id="hero"
        style={{ paddingTop: '100px', marginTop: '0' }}
      >
        <div 
          className="absolute inset-0 scale-110"
          style={{ transform: `translateY(${parallaxOffset}px) scale(1.1)`, zIndex: 0 }}
        >
          <Image
            src={config.heroImage}
            alt={config.name}
            fill
            priority
            className="object-cover"
            placeholder="blur"
            blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nMTAwJScgaGVpZ2h0PScxMDAlJyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnPjxyZWN0IHdpZHRoPScxMDAlJyBoZWlnaHQ9JzEwMCUnIGZpbGw9JyNlZWVlZWUnIC8+PC9zdmc+"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" style={{ zIndex: 1 }} />
        <div 
          className="relative text-center text-white px-6 max-w-4xl mx-auto transition-all duration-1000 ease-out"
          style={{ 
            zIndex: 2,
            willChange: "transform, opacity",
            transition: mounted ? "opacity 1s ease-out, transform 1s ease-out" : "none",
            opacity: mounted ? (visibleSections.has("hero") ? heroOpacity : 0) : 0,
            transform: mounted ? (visibleSections.has("hero") ? "translateY(0)" : "translateY(3rem)") : "translateY(3rem)"
          }}
        >
          <div className="mb-12 mx-auto w-32 h-32 relative drop-shadow-2xl">
            <Image src={config.logo} alt="Logo" fill className="object-contain" />
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 drop-shadow-2xl leading-[1.1] tracking-tight">
            {config.name}
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl mb-12 opacity-95 font-light leading-relaxed tracking-wide max-w-3xl mx-auto">
            {config.tagline}
          </p>
          <Link
            href="/menu"
            className="inline-block rounded-lg bg-[rgb(var(--color-accent))] px-12 py-5 text-white font-semibold text-lg shadow-2xl hover:shadow-[0_0_30px_rgba(var(--color-accent),0.5)] hover:scale-105 transition-all duration-300 tracking-wide"
          >
            Order Now
          </Link>
        </div>
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center gap-2">
            <span className="text-white/80 text-sm font-medium">Scroll</span>
            <svg className="w-6 h-6 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {/* Food Showcase Section 1 */}
      <section 
        className="min-h-screen flex items-center justify-center py-32 bg-white"
        ref={(el) => {
          sectionRefs.current["showcase1"] = el;
        }}
        data-section-id="showcase1"
      >
        <div className="max-w-7xl mx-auto px-6 w-full">
          <div 
            className={`grid md:grid-cols-2 gap-12 lg:gap-16 items-center ${
              visibleSections.has("showcase1") 
                ? "opacity-100 translate-x-0 translate-y-0" 
                : "opacity-0 md:translate-x-[-50px] translate-y-8"
            }`}
            style={{ 
              willChange: "transform, opacity",
              transition: mounted ? "opacity 1s ease-out, transform 1s ease-out" : "none",
              opacity: mounted ? (visibleSections.has("showcase1") ? 1 : 0) : 0,
              transform: mounted 
                ? (visibleSections.has("showcase1") ? "translateX(0) translateY(0)" : "translateX(-3.125rem) translateY(2rem)")
                : "translateX(-3.125rem) translateY(2rem)"
            }}
          >
            <div className="relative h-[500px] md:h-[600px] lg:h-[700px] w-full rounded-3xl overflow-hidden shadow-2xl group">
              {(previewItems[0] || menuItems[0]) && (
                <>
                  <Image
                    src={(previewItems[0] || menuItems[0]).image}
                    alt={(previewItems[0] || menuItems[0]).name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-[1000ms] ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </>
              )}
            </div>
            <div className="space-y-10 text-center md:text-left">
              <div className="inline-block px-5 py-2.5 rounded-full bg-[rgb(var(--color-accent))]/10 text-[rgb(var(--color-accent))] text-sm font-semibold tracking-wide uppercase">
                Our Specialty
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[rgb(var(--color-primary))] leading-[1.15] tracking-tight">
                Fresh Ingredients,<br />
                <span className="text-[rgb(var(--color-accent))]">Authentic Flavors</span>
              </h2>
              <p className="text-lg md:text-xl text-zinc-600 leading-[1.8] max-w-lg mx-auto md:mx-0 tracking-normal">
                Every dish is crafted with care using the finest ingredients. Our chefs bring passion and expertise to every plate, ensuring an unforgettable dining experience that celebrates both tradition and innovation.
              </p>
              <div className="pt-4 flex justify-center md:justify-start">
                <Link
                  href="/menu"
                  className="inline-flex items-center gap-3 rounded-lg bg-[rgb(var(--color-primary))] px-10 py-4 text-white font-semibold hover:bg-[rgb(var(--color-primary))]/90 transition-all duration-300 shadow-lg hover:shadow-xl tracking-wide"
                >
                  Explore Our Menu
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery Grid */}
      <section 
        className="py-32 bg-gradient-to-b from-white via-zinc-50 to-white"
        ref={(el) => {
          sectionRefs.current["gallery"] = el;
        }}
        data-section-id="gallery"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <div className="inline-block px-5 py-2.5 rounded-full bg-[rgb(var(--color-primary))]/10 text-[rgb(var(--color-primary))] text-sm font-semibold mb-6 tracking-wide uppercase">
              Signature Dishes
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[rgb(var(--color-primary))] mb-6 leading-[1.15] tracking-tight">
              Our Signature Dishes
            </h2>
            <p className="text-lg md:text-xl text-zinc-600 max-w-2xl mx-auto leading-relaxed tracking-normal px-4">
              Discover our most beloved creations, each one a masterpiece of flavor and presentation
            </p>
          </div>
          <div 
            className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 justify-items-center ${
              visibleSections.has("gallery") 
                ? "opacity-100 translate-y-0" 
                : "opacity-0 translate-y-12"
            }`}
            style={{ 
              willChange: "transform, opacity",
              transition: mounted ? "opacity 1s ease-out, transform 1s ease-out" : "none",
              opacity: mounted ? (visibleSections.has("gallery") ? 1 : 0) : 0,
              transform: mounted ? (visibleSections.has("gallery") ? "translateY(0)" : "translateY(3rem)") : "translateY(3rem)"
            }}
          >
            {(menuItems.length > 0 ? menuItems : previewItems).slice(0, 6).map((item, idx) => (
              <div
                key={item.id}
                className="group relative h-[400px] w-full max-w-md rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500"
                style={{ 
                  transitionDelay: visibleSections.has("gallery") ? `${idx * 100}ms` : "0ms"
                }}
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 text-white transform translate-y-8 group-hover:translate-y-0 transition-all duration-500">
                  <h3 className="text-xl lg:text-2xl font-bold mb-2 lg:mb-3 leading-tight tracking-tight">{item.name}</h3>
                  <p className="text-sm opacity-90 mb-3 lg:mb-4 leading-relaxed tracking-normal line-clamp-2">{item.desc}</p>
                  <p className="text-xl lg:text-2xl font-bold text-[rgb(var(--color-accent))] tracking-tight">${(item.price / 100).toFixed(2)}</p>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Restaurant Ambiance Section */}
      <section 
        className="min-h-screen relative flex items-center justify-center py-32 overflow-hidden"
        ref={(el) => {
          sectionRefs.current["ambiance"] = el;
        }}
        data-section-id="ambiance"
      >
        <div className="absolute inset-0">
          <div className="grid grid-cols-1 md:grid-cols-2 h-full">
            <div className="relative bg-zinc-900">
              {(previewItems[1] || menuItems[1] || previewItems[0] || menuItems[0]) && (
                <Image
                  src={(previewItems[1] || menuItems[1] || previewItems[0] || menuItems[0])?.image}
                  alt="Restaurant ambiance"
                  fill
                  className="object-cover opacity-90"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
            </div>
            <div className="relative bg-gradient-to-br from-[rgb(var(--color-primary))] via-[rgb(var(--color-primary))]/90 to-[rgb(var(--color-accent))]">
              <div className="absolute inset-0 opacity-30">
                {(previewItems[2] || menuItems[2] || previewItems[0] || menuItems[0]) && (
                  <Image
                    src={(previewItems[2] || menuItems[2] || previewItems[0] || menuItems[0])?.image}
                    alt="Restaurant interior"
                    fill
                    className="object-cover"
                  />
                )}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
          </div>
        </div>
        <div 
          className={`relative z-10 max-w-5xl mx-auto px-6 text-center text-white ${
            visibleSections.has("ambiance") 
              ? "opacity-100 translate-y-0" 
              : "opacity-0 translate-y-12"
          }`}
          style={{ 
            willChange: "transform, opacity",
            transition: mounted ? "opacity 1s ease-out, transform 1s ease-out" : "none",
            opacity: mounted ? (visibleSections.has("ambiance") ? 1 : 0) : 0,
            transform: mounted ? (visibleSections.has("ambiance") ? "translateY(0)" : "translateY(3rem)") : "translateY(3rem)"
          }}
        >
          <div className="inline-block px-5 py-2.5 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-semibold mb-8 tracking-wide uppercase">
            The Experience
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-10 drop-shadow-2xl leading-[1.1] tracking-tight px-4">
            Experience the<br />Atmosphere
          </h2>
          <p className="text-xl md:text-2xl mb-16 opacity-95 leading-[1.7] max-w-3xl mx-auto tracking-normal px-4">
            Step into a warm, inviting space where every detail is designed to make your dining experience memorable. From cozy corners to vibrant gathering areas, we've created the perfect setting for any occasion.
          </p>
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mt-16 max-w-5xl mx-auto px-4">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-10 border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105">
              <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mb-6 mx-auto">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 leading-tight tracking-tight">Cozy Dining</h3>
              <p className="opacity-95 leading-relaxed tracking-normal">Intimate spaces perfect for date nights and quiet meals</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-10 border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105">
              <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mb-6 mx-auto">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 leading-tight tracking-tight">Group Gatherings</h3>
              <p className="opacity-95 leading-relaxed tracking-normal">Spacious areas for celebrations and family dinners</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-10 border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105">
              <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mb-6 mx-auto">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 leading-tight tracking-tight">Outdoor Seating</h3>
              <p className="opacity-95 leading-relaxed tracking-normal">Enjoy fresh air and beautiful views while you dine</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section with Images */}
      <section 
        className="py-32 bg-gradient-to-b from-white via-zinc-50 to-white"
        ref={(el) => {
          sectionRefs.current["about"] = el;
        }}
        data-section-id="about"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div 
            className={`grid md:grid-cols-2 gap-12 lg:gap-16 items-center ${
              visibleSections.has("about") 
                ? "opacity-100 translate-x-0 translate-y-0" 
                : "opacity-0 md:translate-x-[50px] translate-y-8"
            }`}
            style={{ 
              willChange: "transform, opacity",
              transition: mounted ? "opacity 1s ease-out, transform 1s ease-out" : "none",
              opacity: mounted ? (visibleSections.has("about") ? 1 : 0) : 0,
              transform: mounted 
                ? (visibleSections.has("about") ? "translateX(0) translateY(0)" : "translateX(3.125rem) translateY(2rem)")
                : "translateX(3.125rem) translateY(2rem)"
            }}
          >
            <div className="relative h-[500px] md:h-[600px] lg:h-[700px] w-full rounded-3xl overflow-hidden shadow-2xl order-2 md:order-1">
              {(previewItems[0] || menuItems[0]) && (
                <Image
                  src={(previewItems[0] || menuItems[0]).image}
                  alt="Restaurant interior"
                  fill
                  className="object-cover"
                />
              )}
            </div>
            <div className="space-y-10 order-1 md:order-2 text-center md:text-left">
              <div className="inline-block px-5 py-2.5 rounded-full bg-[rgb(var(--color-accent))]/10 text-[rgb(var(--color-accent))] text-sm font-semibold tracking-wide uppercase">
                About Us
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[rgb(var(--color-primary))] leading-[1.15] tracking-tight">
                Our Story
              </h2>
              <p className="text-lg md:text-xl text-zinc-600 leading-[1.8] tracking-normal max-w-lg mx-auto md:mx-0">
                Welcome to {config.name}. We serve fresh, flavorful dishes prepared with care. Stop by for
                a quick bite or a leisurely meal with friends and family. Our commitment to quality and hospitality has made us a beloved destination in the community.
              </p>
              <div className="pt-4 w-full">
                <div className="flex flex-col md:flex-row gap-6 justify-center items-stretch max-w-4xl mx-auto">
                  <div className="flex items-start gap-6 p-8 rounded-2xl bg-white border border-zinc-200 shadow-sm hover:shadow-md transition-shadow flex-1 max-w-md mx-auto md:mx-0">
                    <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-[rgb(var(--color-accent))]/10 flex items-center justify-center">
                      <svg className="w-8 h-8 text-[rgb(var(--color-accent))]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-xl mb-4 text-zinc-900 leading-tight tracking-tight">Hours</h3>
                      <div className="space-y-2 text-zinc-600 leading-relaxed tracking-normal">
                        <p>Mon–Fri: {config.hours.monFri}</p>
                        <p>Sat: {config.hours.sat}</p>
                        <p>Sun: {config.hours.sun}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-6 p-8 rounded-2xl bg-white border border-zinc-200 shadow-sm hover:shadow-md transition-shadow flex-1 max-w-md mx-auto md:mx-0">
                    <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-[rgb(var(--color-accent))]/10 flex items-center justify-center">
                      <svg className="w-8 h-8 text-[rgb(var(--color-accent))]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-xl mb-4 text-zinc-900 leading-tight tracking-tight">Location</h3>
                      <div className="space-y-2 text-zinc-600 leading-relaxed tracking-normal">
                        <p>{config.contact.address}</p>
                        <p>{config.contact.phone}</p>
                        <p>{config.contact.email}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section 
        className="relative min-h-[80vh] flex items-center justify-center py-32 overflow-hidden"
        ref={(el) => {
          sectionRefs.current["cta"] = el;
        }}
        data-section-id="cta"
      >
        <div className="absolute inset-0">
          {(previewItems[1] || menuItems[1] || previewItems[0] || menuItems[0]) && (
            <Image
              src={(previewItems[1] || menuItems[1] || previewItems[0] || menuItems[0])?.image}
              alt="Call to action"
              fill
              className="object-cover scale-110"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[rgb(var(--color-primary))]/95 via-[rgb(var(--color-primary))]/90 to-[rgb(var(--color-accent))]/95" />
        </div>
        <div 
          className={`relative z-10 text-center text-white px-6 max-w-5xl mx-auto ${
            visibleSections.has("cta") 
              ? "opacity-100 translate-y-0" 
              : "opacity-0 translate-y-12"
          }`}
          style={{ 
            willChange: "transform, opacity",
            transition: mounted ? "opacity 1s ease-out, transform 1s ease-out" : "none",
            opacity: mounted ? (visibleSections.has("cta") ? 1 : 0) : 0,
            transform: mounted ? (visibleSections.has("cta") ? "translateY(0)" : "translateY(3rem)") : "translateY(3rem)"
          }}
        >
          <div className="inline-block px-5 py-2.5 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-semibold mb-8 tracking-wide uppercase">
            Get Started
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-10 drop-shadow-2xl leading-[1.1] tracking-tight px-4">
            Ready to Order?
          </h2>
          <p className="text-xl md:text-2xl mb-14 opacity-95 leading-[1.7] max-w-3xl mx-auto tracking-normal px-4">
            Discover our full menu and place your order today. We're here to serve you with the finest cuisine and exceptional service!
          </p>
          <Link
            href="/menu"
            className="inline-flex items-center gap-3 rounded-lg bg-white text-[rgb(var(--color-primary))] px-12 py-5 font-bold text-lg shadow-2xl hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:scale-105 transition-all duration-300 tracking-wide"
          >
            View Full Menu
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}
