import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import academicPathwayIcon from "../assets/academic-pathway-icon.svg";

const pathwayCards = [
  {
    step: "01",
    label: "Discover",
    title: "Focused foundations",
    description:
      "Core classroom habits help students build confidence, curiosity, and steady academic discipline.",
  },
  {
    step: "02",
    label: "Grow",
    title: "A campus built for readiness",
    description:
      "Learning extends across shared spaces where students practice leadership, service, and collaboration.",
  },
  {
    step: "03",
    label: "Lead",
    title: "Prepared for what comes next",
    description:
      "Students leave each stage equipped to think clearly, act responsibly, and keep growing.",
  },
];

function AcademicMotionStyles() {
  return (
    <style>
      {`
        @keyframes academicUnderlineDraw {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }

        .academic-glide-up {
          opacity: 0;
          transform: translateY(34px);
          transition:
            opacity 760ms cubic-bezier(0.22, 1, 0.36, 1),
            transform 760ms cubic-bezier(0.22, 1, 0.36, 1);
          will-change: opacity, transform;
        }

        .academic-glide-up.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .academic-underline-reveal {
          opacity: 0;
          transform: scaleX(0);
          transform-origin: left center;
        }

        .academic-underline-reveal.is-visible {
          opacity: 1;
          animation: academicUnderlineDraw 720ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @keyframes acaFloatA {
          0%, 100% { translate: 0 0; }
          30% { translate: 6px -8px; }
          65% { translate: -4px 5px; }
        }

        @keyframes acaFloatB {
          0%, 100% { translate: 0 0; }
          35% { translate: -7px -4px; }
          70% { translate: 5px 7px; }
        }

        @keyframes acaFloatC {
          0%, 100% { translate: 0 0; rotate: 0deg; }
          30% { translate: 4px -6px; rotate: 3deg; }
          65% { translate: -5px 4px; rotate: -2deg; }
        }

        .aca-float-a { animation: acaFloatA 7.6s ease-in-out -1.2s infinite; }
        .aca-float-b { animation: acaFloatB 8.3s ease-in-out -2.8s infinite; }
        .aca-float-c { animation: acaFloatC 7.8s ease-in-out -0.6s infinite; }

        @media (prefers-reduced-motion: reduce) {
          .academic-glide-up,
          .academic-underline-reveal,
          .aca-float-a,
          .aca-float-b,
          .aca-float-c {
            animation: none !important;
            opacity: 1;
            transform: none;
          }
        }
      `}
    </style>
  );
}

const cardColors = [
  "#FFD6D6", "#D6E8FF", "#D6FFD6", "#FFF4D6",
  "#E8D6FF", "#FFD6EC", "#D6FFF4", "#FFECD6",
  "#D6F0FF", "#F4FFD6",
];



const AcademicBackgroundArtwork = React.memo(function AcademicBackgroundArtwork() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 text-[#7869d7]" aria-hidden="true">
      <svg
        className="absolute right-7 top-8 h-12 w-12 text-[#f7b719] aca-float-a sm:right-12 sm:top-10 lg:left-[calc(50%_-_500px)] lg:right-auto lg:top-11 lg:h-[58px] lg:w-[58px]"
        viewBox="0 0 100 100"
        fill="none"
      >
        <path
          d="M50 9 59.6 36.5 88.7 37.1 65.5 54.8 73.9 82.7 50 66 26.1 82.7 34.5 54.8 11.3 37.1 40.4 36.5 50 9Z"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M82 17 88 10M91 29l10-2M69 8l2-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>

      <svg
        className="absolute -left-8 top-[520px] h-20 w-36 text-[#49bd7a] aca-float-b sm:left-4 sm:top-[51%] lg:left-[calc(50%_-_515px)] lg:top-[328px] lg:h-20 lg:w-36"
        viewBox="0 0 220 140"
        fill="none"
      >
        <path d="M0 80c37 23 68 5 85-28 12-24 25-19 20 1-7 29 25 55 73 37" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        <path d="M102 53c10 4 23 15 31 33" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </svg>

      <svg
        className="absolute -right-8 top-[600px] h-16 w-16 text-[#7b2dff] aca-float-c sm:right-8 sm:top-24 lg:right-[calc(50%_-_500px)] lg:top-9 lg:h-[68px] lg:w-[68px]"
        viewBox="0 0 120 120"
        fill="none"
      >
        <path d="M12 19 106 12 65 92 51 58 12 19Z" fill="#e8e5ff" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
        <path d="M51 58 106 12 38 45" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      <svg
        className="absolute right-10 top-24 h-8 w-8 rotate-12 text-[#73c8f5] aca-float-a sm:right-24 sm:top-28 lg:right-[calc(50%_-_255px)] lg:top-[88px] lg:h-8 lg:w-8"
        viewBox="0 0 44 44"
        fill="none"
      >
        <rect x="8" y="8" width="28" height="28" rx="3" stroke="currentColor" strokeWidth="5" />
      </svg>

      <svg
        className="absolute bottom-20 left-12 h-14 w-24 text-[#7869d7] aca-float-b sm:bottom-8 sm:left-24 lg:bottom-4 lg:left-[calc(50%_-_455px)] lg:h-12 lg:w-24"
        viewBox="0 0 150 90"
        fill="none"
      >
        <path d="M0 66c20-34 46-46 68-8 23 39 37-18 80 7" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </svg>
    </div>
  );
});

const AcademicCardRow = React.memo(function AcademicCardRow() {
  const [randomColors] = useState(
    () => pathwayCards.map(() => cardColors[Math.floor(Math.random() * cardColors.length)]),
  );

  return (
    <div className="mx-auto mt-8 grid max-w-[1180px] gap-5 md:grid-cols-3">
      {pathwayCards.map((card, i) => (
        <div
          key={card.title}
          className="rounded-2xl p-6 shadow-lg"
          style={{ backgroundColor: randomColors[i] }}
        >
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-bold uppercase tracking-[0.28em]">
              {card.label}
            </p>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/50 text-xs font-extrabold">
              {card.step}
            </span>
          </div>
          <h3
            className="mt-3 text-xl font-bold leading-tight"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            {card.title}
          </h3>
          <p className="mt-2 text-sm leading-6 opacity-80">
            {card.description}
          </p>
        </div>
      ))}
    </div>
  );
});

export default function AcademicFlip() {
  const headingRef = useRef(null);
  const [isHeadingVisible, setIsHeadingVisible] = useState(() => {
    if (typeof window === "undefined") return false;

    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const headingNode = headingRef.current;
    if (!headingNode) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsHeadingVisible(entry.isIntersecting && entry.intersectionRatio > 0.12);
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: [0, 0.12, 0.32],
      }
    );

    observer.observe(headingNode);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="academics" className="relative overflow-hidden bg-[#fffefa] px-5 py-16 text-[#171727] sm:px-8 lg:px-14 lg:py-20">
      <AcademicMotionStyles />
      <AcademicBackgroundArtwork />

      <div ref={headingRef} className="relative z-10 mx-auto mb-14 max-w-[1760px] px-5 sm:px-8 lg:mb-20 lg:px-14">
        <div className={`academic-glide-up flex items-center justify-center gap-3 ${isHeadingVisible ? "is-visible" : ""}`}>
          <img
            src={academicPathwayIcon}
            alt=""
            aria-hidden="true"
            className="h-12 w-12 shrink-0 sm:h-14 sm:w-14"
            loading="lazy"
          />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.32em] text-[#6657c8]">
              Academic Pathway
            </p>
            <div
              className={`academic-underline-reveal mt-3 h-0.5 w-16 bg-[#6657c8] ${
                isHeadingVisible ? "is-visible" : ""
              }`}
              style={{ animationDelay: "80ms" }}
            />
          </div>
        </div>
        <h2
          className={`academic-glide-up mt-5 text-center text-[2.15rem] font-bold leading-[1.04] sm:text-[2.65rem] lg:text-[3rem] ${
            isHeadingVisible ? "is-visible" : ""
          }`}
          style={{
            transitionDelay: "120ms",
            fontFamily: "Georgia, 'Times New Roman', serif",
          }}
        >
          Learning that turns{" "}
          <span className="italic text-[#6657c8]">into readiness.</span>
        </h2>
        <p
          className={`academic-glide-up mx-auto mt-5 max-w-[540px] text-center text-base leading-7 text-[#555568] ${
            isHeadingVisible ? "is-visible" : ""
          }`}
          style={{ transitionDelay: "220ms" }}
        >
          Students move through clear academic stages, from core classroom
          foundations to confident assessment preparation.
        </p>
      </div>

      <div className="relative z-10 mx-auto max-w-[1760px]  px-8 lg:px-14">
        <div className="grid items-center gap-10 lg:grid-cols-[2fr_1fr]">
          <div className={`academic-glide-up ${isHeadingVisible ? "is-visible" : ""}`}>
            <div className="sm:scale-110 md:scale-[1.25] transform lg:translate-x-[] translate-x-[-1.5rem] lg:scale-[1.35] origin-left overflow-visible" style={{ width: "clamp(300px, 55vw, 780px)" }}></div>
          </div>
        </div>

        <div className="mt-16 lg:mt-20">
          <AcademicCardRow />
        </div>
      </div>
    </section>
  );
}
