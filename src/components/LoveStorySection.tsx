import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { FlourishDivider } from './FlourishDivider';

interface StoryFrameProps {
  title: string;
  body: string;
  align?: 'left' | 'right';
}

function OrnateStoryBox({ title, body }: StoryFrameProps) {
  return (
    <div className="relative rounded-xl border border-[#af6716]/45 bg-[#fcf3ea]/80 px-4 py-4 text-center shadow-[0_6px_18px_rgba(84,35,21,0.05)] sm:px-6 sm:py-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-1.5 rounded-lg border border-[#af6716]/25"
      />
      <h3 className="font-script-vibes relative text-2xl text-[#921f2f] sm:text-3xl md:text-[2rem]">
        {title}
      </h3>
      <p className="font-serif-cardo relative mt-1.5 text-xs leading-relaxed text-[#625744] sm:text-sm md:text-base">
        {body}
      </p>
    </div>
  );
}

export function LoveStorySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.story-header > *', {
          opacity: 0,
          y: 36,
          scale: 0.94,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.story-header',
            start: 'top 94%',
            end: 'top 58%',
            scrub: 1.0,
          },
        });

        gsap.from('.story-spine-line', {
          scaleY: 0,
          transformOrigin: 'top center',
          ease: 'none',
          scrollTrigger: {
            trigger: '.story-timeline',
            start: 'top 84%',
            end: 'bottom 76%',
            scrub: 0.9,
          },
        });

        const rows = sectionRef.current?.querySelectorAll<HTMLElement>('.story-row');
        rows?.forEach((row) => {
          const leftEl = row.querySelector('.story-col-left');
          const rightEl = row.querySelector('.story-col-right');
          const marker = row.querySelector('.story-node-marker');

          if (marker) {
            gsap.from(marker, {
              opacity: 0,
              scale: 0.25,
              rotation: -90,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 92%',
                end: 'top 58%',
                scrub: 0.95,
              },
            });
          }

          if (leftEl) {
            gsap.from(leftEl, {
              opacity: 0,
              x: -96,
              y: 28,
              rotation: -4.5,
              scale: 0.91,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 94%',
                end: 'top 54%',
                scrub: 1.05,
              },
            });
          }

          if (rightEl) {
            gsap.from(rightEl, {
              opacity: 0,
              x: 96,
              y: 28,
              rotation: 4.5,
              scale: 0.91,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 94%',
                end: 'top 54%',
                scrub: 1.05,
              },
            });
          }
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
      id="story"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#f9e8d9] py-12 sm:py-16 lg:py-24"
    >
      <div className="relative z-10 mx-auto max-w-[430px] px-4 md:max-w-[800px] md:px-8 lg:max-w-[980px]">
        {/* Header */}
        <div
          className="story-header flex flex-col items-center text-center"
          style={{ perspective: '900px' }}
        >
          <img
            src="/assets/canva/MAHb07z1w58.png"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="mb-2 h-auto w-9 select-none"
          />
          <p className="font-serif-baskerville text-xs tracking-[0.26em] text-[#625744] uppercase sm:text-sm">
            Our Journey
          </p>
          <h2 className="font-script-vibes mt-1 text-5xl text-[#921f2f] sm:text-6xl">
            Our Love Story
          </h2>
        </div>

        {/* Vertical Timeline */}
        <div className="story-timeline relative mt-10 space-y-10 sm:mt-14 sm:space-y-14">
          {/* Crimson dashed center spine */}
          <div
            aria-hidden="true"
            className="story-spine-line pointer-events-none absolute top-4 bottom-4 left-1/2 w-[2px] -translate-x-1/2 border-l-2 border-dashed border-[#e15a67]"
          />

          {/* Row 1: Where It All Began (Left) + Messenger Card (Right) */}
          <div className="story-row relative grid grid-cols-[1fr_28px_1fr] items-center gap-2 sm:grid-cols-[1fr_44px_1fr] sm:gap-5 md:gap-8">
            <div className="story-col-left">
              <OrnateStoryBox
                title="Where It All Began"
                body="A simple Facebook message started a story we never saw coming."
              />
            </div>

            <div className="flex justify-center">
              <img
                src="/assets/canva/MAHW1CzcdeU.png"
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="story-node-marker relative z-10 h-auto w-6 select-none sm:w-8"
              />
            </div>

            <div className="story-col-right">
              <div className="rotate-2 rounded-xl border border-[#d6dce6] bg-white p-2.5 shadow-[0_8px_22px_rgba(48,66,84,0.12)] transition-transform duration-300 hover:rotate-0 sm:p-4">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0066ff]/12 text-[10px] font-bold text-[#0066ff] sm:h-8 sm:w-8 sm:text-xs">
                    A
                  </span>
                  <div className="min-w-0 text-left">
                    <p className="truncate text-[11px] font-semibold text-[#0066ff] sm:text-sm">
                      Anoop
                    </p>
                    <p className="truncate text-[9px] text-[#0066ff]/75 sm:text-xs">
                      Active on Messenger
                    </p>
                  </div>
                </div>

                <div className="mt-2.5 space-y-1.5 sm:mt-3 sm:space-y-2">
                  <div className="flex justify-start">
                    <span className="rounded-2xl bg-slate-100 px-2.5 py-1 text-[10px] text-[#4b3825] sm:px-3 sm:py-1.5 sm:text-xs">
                      Hello
                    </span>
                  </div>
                  <div className="flex justify-end">
                    <span className="rounded-2xl bg-[#0066ff] px-2.5 py-1 text-[10px] text-white sm:px-3 sm:py-1.5 sm:text-xs">
                      Hi
                    </span>
                  </div>
                </div>

                <p className="font-serif-editorial mt-2.5 text-center text-[9px] italic text-[#0066ff] sm:mt-3 sm:text-xs">
                  And the conversation turned into a lifetime...
                </p>
              </div>
            </div>
          </div>

          {/* Row 2: Sunset Polaroid 03. (Left) + Building Our Story (Right) */}
          <div className="story-row relative grid grid-cols-[1fr_28px_1fr] items-center gap-2 sm:grid-cols-[1fr_44px_1fr] sm:gap-5 md:gap-8">
            <div className="story-col-left relative flex justify-center">
              <div className="relative -rotate-2 transition-transform duration-300 hover:rotate-0">
                <img
                  src="/assets/canva/MAHb04n9Xmc.png"
                  alt="Roopa and Anoop watching the sunset together"
                  referrerPolicy="no-referrer"
                  className="h-auto w-full max-w-[165px] select-none drop-shadow-md sm:max-w-[260px] md:max-w-[300px]"
                />
                <span className="font-serif-editorial absolute bottom-4 left-4 text-sm font-semibold text-[#bd7b27] sm:bottom-6 sm:left-6 sm:text-lg">
                  03.
                </span>
              </div>
            </div>

            <div className="flex justify-center">
              <img
                src="/assets/canva/MAHW1CzcdeU.png"
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="story-node-marker relative z-10 h-auto w-6 select-none sm:w-8"
              />
            </div>

            <div className="story-col-right">
              <OrnateStoryBox
                title="Building Our Story"
                body="Over the next 2.5 years in India, friendship turned into love, and moments turned into memories."
              />
            </div>
          </div>

          {/* Row 3: Building Our Story (Left) + NYC Night Polaroid (Right) */}
          <div className="story-row relative grid grid-cols-[1fr_28px_1fr] items-center gap-2 sm:grid-cols-[1fr_44px_1fr] sm:gap-5 md:gap-8">
            <div className="story-col-left">
              <OrnateStoryBox
                title="Building Our Story"
                body="Over the next 2.5 years in India, friendship turned into love, and moments turned into memories."
              />
            </div>

            <div className="flex justify-center">
              <img
                src="/assets/canva/MAHW1CzcdeU.png"
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="story-node-marker relative z-10 h-auto w-6 select-none sm:w-8"
              />
            </div>

            <div className="story-col-right flex justify-center">
              <img
                src="/assets/canva/MAHb07rIqyo.png"
                alt="Roopa smiling in Times Square at night"
                referrerPolicy="no-referrer"
                className="h-auto w-full max-w-[140px] rotate-2 select-none drop-shadow-md transition-transform duration-300 hover:rotate-0 sm:max-w-[220px] md:max-w-[260px]"
              />
            </div>
          </div>

          {/* Row 4: Go-Karting Polaroid (Left) + Building Our Story (Right) */}
          <div className="story-row relative grid grid-cols-[1fr_28px_1fr] items-center gap-2 sm:grid-cols-[1fr_44px_1fr] sm:gap-5 md:gap-8">
            <div className="story-col-left flex justify-center">
              <div className="relative -rotate-2 transition-transform duration-300 hover:rotate-0">
                <img
                  src="/assets/canva/MAHb0x5erag.png"
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="pointer-events-none absolute -top-2 left-1/2 z-10 w-8 -translate-x-1/2 select-none sm:w-11"
                />
                <img
                  src="/assets/canva/MAHb011WOjY.png"
                  alt="Anoop smiling inside a red go-kart"
                  referrerPolicy="no-referrer"
                  className="h-auto w-full max-w-[145px] select-none drop-shadow-md sm:max-w-[230px] md:max-w-[270px]"
                />
              </div>
            </div>

            <div className="flex justify-center">
              <img
                src="/assets/canva/MAHW1CzcdeU.png"
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="story-node-marker relative z-10 h-auto w-6 select-none sm:w-8"
              />
            </div>

            <div className="story-col-right">
              <OrnateStoryBox
                title="Building Our Story"
                body="Over the next 2.5 years in India, friendship turned into love, and moments turned into memories."
              />
            </div>
          </div>
        </div>

        {/* Timeline Footer Heart Flourish */}
        <div className="mt-10 flex flex-col items-center gap-3 sm:mt-14">
          <img
            src="/assets/canva/MAHb08Jcrh4.png"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="h-auto w-28 select-none sm:w-36"
          />
          <FlourishDivider src="/assets/canva/MAHb0wi-t-A.png" widthClass="w-48 sm:w-64" />
        </div>
      </div>
    </section>
  );
}
