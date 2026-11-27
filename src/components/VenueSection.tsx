import { useEffect, useRef } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { gsap } from '../lib/gsap';
import { FlourishDivider } from './FlourishDivider';

const VENUE_ADDRESS = 'Sapthapadi Palace, West of Chord Road, Rajajinagar, Bangalore, Karnataka';
const GOOGLE_MAPS_DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  VENUE_ADDRESS
)}`;
const GOOGLE_MAPS_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(
  VENUE_ADDRESS
)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

export function VenueSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.venue-header > *', {
          opacity: 0,
          y: 36,
          scale: 0.94,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.venue-header',
            start: 'top 94%',
            end: 'top 60%',
            scrub: 1.0,
          },
        });

        gsap.from('.venue-palace', {
          opacity: 0,
          scale: 0.9,
          y: 36,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.venue-palace',
            start: 'top 95%',
            end: 'top 60%',
            scrub: 1.05,
          },
        });

        gsap.from('.venue-plaque', {
          opacity: 0,
          x: -88,
          y: 28,
          rotation: -4.5,
          scale: 0.91,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.venue-plaque',
            start: 'top 96%',
            end: 'top 62%',
            scrub: 1.05,
          },
        });

        gsap.from('.venue-map-card', {
          opacity: 0,
          x: 88,
          y: 28,
          rotation: 4.5,
          scale: 0.91,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.venue-map-card',
            start: 'top 96%',
            end: 'top 62%',
            scrub: 1.05,
          },
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      id="venue"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#f9e8d9] pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Symmetric upright bottom corner rose clusters */}
      <img
        src="/assets/canva/MAHb1icvbpk.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute bottom-0 left-0 z-0 w-28 -scale-x-100 select-none sm:w-36 md:w-44"
      />
      <img
        src="/assets/canva/MAHb1icvbpk.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute right-0 bottom-0 z-0 w-28 select-none sm:w-36 md:w-44"
      />

      <div
        className="relative z-10 mx-auto max-w-[430px] px-5 text-center md:max-w-[820px] lg:max-w-[1040px]"
        style={{ perspective: '900px' }}
      >
        {/* Header */}
        <div className="venue-header flex flex-col items-center">
          <FlourishDivider src="/assets/canva/MAHb1iMOB_8.png" widthClass="w-36 sm:w-44" />

          <p className="font-serif-baskerville mt-4 text-xs tracking-[0.28em] text-[#6d0d0d] uppercase sm:text-sm">
            The Destination
          </p>

          <img
            src="/assets/canva/MAHb1msK3NE.png"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="mt-1.5 h-auto w-44 select-none"
          />

          <h2 className="font-script-vibes mt-3 text-5xl text-[#6d0d0d] sm:text-6xl">
            Where We Celebrate
          </h2>
        </div>

        {/* Palace Illustration */}
        <div className="venue-palace mx-auto mt-6 max-w-[330px] sm:max-w-[520px] md:max-w-[680px]">
          <img
            src="/assets/canva/MAHb11LGVlQ.png"
            alt="Sapthapadi Palace illuminated exterior with floral archway"
            referrerPolicy="no-referrer"
            className="h-auto w-full rounded-xl object-contain shadow-lg"
          />
        </div>

        {/* Venue Plaque & Map Layout: Stacked on mobile, balanced 2-col on desktop */}
        <div className="mt-8 flex items-center justify-center">
          {/* Ornate Venue Plaque */}
          {/* <div className="venue-plaque relative mx-auto w-full max-w-[320px] sm:max-w-[380px]">
            <img
              src="/assets/canva/MAHb1nLML4U.png"
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="relative z-10 mx-auto -mb-3 h-auto w-7 select-none"
            />
            <div className="relative">
              <img
                src="/assets/canva/MAHb1rE_FTY.png"
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="h-auto w-full select-none drop-shadow-md"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center px-8 py-4 text-center">
                <h3 className="font-serif-baskerville text-lg font-bold text-[#6d0d0d] sm:text-xl">
                  Sapthapadi Palace
                </h3>
                <img
                  src="/assets/canva/MAHb1oKuOnU.png"
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="my-1.5 h-auto w-28 select-none"
                />
                <p className="font-serif-baskerville text-xs leading-relaxed text-[#6d0d0d] sm:text-sm">
                  West of Chord Road, Rajajinagar,
                  <br />
                  Bangalore, Karnataka.
                </p>
              </div>
              <img
                src="/assets/canva/MAHb1todGd4.png"
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="pointer-events-none absolute -bottom-3 -left-4 z-10 h-auto w-16 select-none sm:w-20"
              />
              <img
                src="/assets/canva/MAHb1uBnL3s.png"
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="pointer-events-none absolute right-2 -bottom-2 z-10 h-auto w-10 select-none sm:w-12"
              />
            </div>
          </div> */}

          {/* Embedded Interactive Google Map */}
          <div className="venue-map-card flex flex-col items-center">
            <div className="w-[680px] max-w-[680px] overflow-hidden rounded-2xl border-2 border-[#c89643] bg-[#fff9f0] p-2 shadow-md">
              <iframe
                title="Sapthapadi Palace Bangalore Map"
                src={GOOGLE_MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-56 w-full! rounded-xl border-0 sm:h-64"
              />
            </div>

            {/* Get Directions Gold CTA */}
            {/* <a
              href={GOOGLE_MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border-2 border-[#b98233] bg-gradient-to-b from-[#f6d99a] via-[#eab965] to-[#d0953e] px-8 py-3 font-serif-baskerville text-sm font-semibold tracking-wide text-[#5a0b0b] shadow-[0_8px_20px_rgba(118,6,29,0.16)] transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#76061d] sm:text-base"
            >
              <MapPin className="h-4 w-4 text-[#7b0f0f]" aria-hidden="true" />
              <span>Get Directions</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a> */}
          </div>
        </div>

        <FlourishDivider
          src="/assets/canva/MAHb1nNfU3Q.png"
          className="mt-12"
          widthClass="w-52 sm:w-64"
        />
      </div>
    </section>
  );
}
