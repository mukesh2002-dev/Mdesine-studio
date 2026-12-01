"use client";

import { Award, Star, UserCheck } from "lucide-react";

const highlights = [
  { icon: Award, label: "Empaneled Architect of Patna & Madhubani Municipal Corporation", color: "text-[#D9531E]" },
  { icon: Star, label: "100+ Projects Delivered", color: "text-amber-400 fill-amber-400" },
  { icon: UserCheck, label: "15+ Years Experience", color: "text-[#D9531E]" },
];

/**
 * The track holds this many identical copies of `highlights`. The scroll
 * animation shifts by exactly one copy (100% / COPIES) so the loop is seamless.
 * Changing one number without the other makes the ticker visibly jump.
 */
const MARQUEE_COPIES = 3;

export default function TopBanner() {
  return (
    <div className="overflow-hidden border-b border-slate-800/80 bg-[#061224] text-slate-200">
      <div className="marquee-track flex w-max min-w-full py-2.5 text-[11px] font-medium sm:text-xs">
        {Array.from({ length: MARQUEE_COPIES }, (_, copyIndex) => (
          // Each copy is a self-contained group with identical padding, so one
          // group is exactly 1 / MARQUEE_COPIES of the track width.
          // Copies after the first are hidden from assistive tech so the banner
          // is not announced three times.
          <div
            key={copyIndex}
            aria-hidden={copyIndex > 0}
            className="flex shrink-0 items-center gap-6 px-3"
          >
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-slate-200"
                >
                  <Icon className={`h-3.5 w-3.5 ${item.color}`} />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <style jsx>{`
        .marquee-track {
          animation: marquee-scroll 18s linear infinite;
        }

        .marquee-track:hover,
        .marquee-track:focus-within {
          animation-play-state: paused;
        }

        @keyframes marquee-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            /* One full copy == a seamless loop point. */
            transform: translateX(calc(-100% / 3));
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
