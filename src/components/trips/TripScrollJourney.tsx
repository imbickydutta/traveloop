"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useMotionTemplate, useMotionValueEvent, type MotionValue } from "framer-motion";
import Image from "next/image";
import StarfieldCanvas from "@/components/ui/StarfieldCanvas";
import { TripDay } from "@/types/trip";

const RENDER_WINDOW   = 2;
const SCROLL_PER_CARD = 80;
const TILTS           = [0, -4, 3, -5, 3.5, -3, 4.5, -3.5, 2.5];

function DayNumber({ number, accent }: { number: number; accent: string }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute left-4 top-4 z-10 rounded-xl border border-white/20 bg-black/80 px-3 py-2 text-4xl font-black leading-none tracking-tighter tabular-nums sm:left-5 sm:top-5 sm:text-5xl lg:text-6xl"
      style={{ color: accent }}
    >
      {String(number).padStart(2, "0")}
    </span>
  );
}

function useIsMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    setMobile(window.matchMedia("(max-width: 768px)").matches);
  }, []);
  return mobile;
}

/* ── Stack card ── */
function StackCard({
  day, index, activeIndex, activeValue, accent, isMobile,
}: {
  day: TripDay;
  index: number;
  activeIndex: MotionValue<number>;
  activeValue: number;
  accent: string;
  isMobile: boolean;
}) {
  const isLeft = day.side === "left";
  const photo = day.detail?.photo;
  const isNear = Math.abs(index - activeValue) <= 2;

  const y = useTransform(activeIndex, (a) => {
    const pos = index - a;
    if (pos >  1.2) return "110vh";
    if (pos >  0)   return `${pos * 80}vh`;
    return "0vh";
  });

  const rotate = useTransform(activeIndex, (a) => {
    const pos = index - a;
    if (pos > -0.05) return 0;
    const t = Math.min(1, (Math.abs(pos) - 0.05) / 0.9);
    return TILTS[index % TILTS.length] * t;
  });

  const scale = useTransform(activeIndex, (a) => {
    const pos = index - a;
    if (pos >  1)   return 0.86;
    if (pos >  0)   return 0.86 + (1 - pos) * 0.16;
    if (!isMobile && pos > -0.15) return 1.02 - Math.abs(pos) / 0.15 * 0.02;
    return 1.0;
  });

  const opacity = useTransform(activeIndex, (a) => {
    const pos   = index - a;
    const depth = -pos;
    if (pos >  1.2) return 0;
    if (depth > 5)  return Math.max(0, 1 - (depth - 5) * 0.4);
    return 1;
  });

  const transform = useMotionTemplate`translateY(${y}) rotate(${rotate}deg) scale(${scale})`;

  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      style={{ transform, opacity, zIndex: index + 1, willChange: isNear ? "transform" : "auto" }}
    >
      {day.detail ? (
        <article aria-hidden={index !== activeValue} className="relative isolate flex h-[min(68svh,36rem)] lg:h-[min(70svh,42rem)] max-h-[calc(100svh-13rem)] w-[calc(100%-2.25rem)] max-w-lg flex-col justify-end overflow-hidden rounded-2xl border border-white/15 bg-[#111817] shadow-xl sm:max-h-[calc(100svh-10rem)] lg:max-w-[36rem]">
          {photo && (
            <>
              <Image src={photo.src} alt="" fill sizes="(min-width: 1024px) 576px, (min-width: 550px) 512px, 90vw" className="-z-30 scale-110 object-cover blur-lg" style={{ objectPosition: photo.position }} />
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 576px, (min-width: 550px) 512px, 90vw" className="-z-20 object-contain object-top" />
              <DayNumber number={day.day} accent={accent} />
            </>
          )}
          <div className="relative isolate">
            <div className="pointer-events-none absolute inset-x-0 -top-24 bottom-0 -z-10 bg-gradient-to-t from-[#07100e] via-[#07100e]/85 via-60% to-transparent" />
            <DayText day={day} accent={accent} compact />
          </div>
        </article>
      ) : (
      <div
        className="relative rounded-2xl overflow-hidden w-[calc(85vw-27px)] sm:w-[500px] h-[49vh] sm:h-[58vh]"
        style={{
          boxShadow: isMobile
            ? "0 8px 24px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.08)"
            : "0 32px 80px rgba(0,0,0,0.85), 0 8px 24px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.08)",
        }}
      >
        <Image src={day.image} alt="" fill sizes="(max-width: 640px) calc(85vw - 27px), 500px" className="object-cover object-center" priority={index === 0} />
        <div className="absolute bottom-0 inset-x-0 h-[70%]"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.93) 0%, rgba(0,0,0,0.55) 55%, transparent 100%)" }} />

        {/* Day number + date */}
        <div className="absolute left-5 top-5 flex flex-col items-start">
          <span className="font-black leading-none tracking-tighter" style={{ fontSize: "clamp(2.8rem, 9vh, 4.5rem)", color: accent }}>
            {String(day.day).padStart(2, "0")}
          </span>
          <span className="text-[12px] font-bold tracking-[0.28em] uppercase mt-1" style={{ color: "rgba(255,255,255,0.65)" }}>
            {day.date}
          </span>
        </div>

        {/* Text panel */}
        <div className={`absolute bottom-0 left-0 right-0 px-5 pb-6 pt-10 ${isLeft ? "" : "text-right"}`}>
          <p className="text-[12px] font-bold tracking-[0.25em] uppercase mb-2.5" style={{ color: "rgba(255,255,255,0.65)" }}>
            {day.location}
          </p>
          <h3 className="font-script font-bold leading-[1.1] text-white mb-3"
            style={{ fontSize: "clamp(1.5rem, 5vh, 2rem)", textShadow: isMobile ? undefined : "0 2px 16px rgba(0,0,0,0.7)" }}>
            {day.title.split(" ").slice(0, -1).join(" ")}{" "}
            <span style={{ color: accent }} className="italic">
              {day.title.split(" ").slice(-1)[0]}
            </span>
          </h3>
          <div className="mb-4 h-px w-12" style={{ background: `${accent}80`, marginLeft: isLeft ? 0 : "auto" }} />
          <ul className={`space-y-2.5 ${isLeft ? "" : "flex flex-col items-end"}`}>
            {day.bullets.map((b, j) => (
              <li key={j} className={`flex items-center gap-3 text-[13px] font-medium ${isLeft ? "" : "flex-row-reverse"}`}
                style={{ color: "rgba(255,255,255,0.88)", textShadow: isMobile ? undefined : "0 1px 8px rgba(0,0,0,0.8)" }}>
                <span className="w-[6px] h-[6px] rounded-full flex-shrink-0" style={{ background: accent }} />
                <span className="leading-snug">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      )}
    </motion.div>
  );
}

function ProgressBar({ activeIndex, total, accent }: { activeIndex: MotionValue<number>; total: number; accent: string }) {
  const scaleX = useTransform(activeIndex, [0, total - 1], [0, 1]);
  return (
    <div className="absolute top-0 inset-x-0 h-[1.5px] bg-white/8 z-[60]">
      <motion.div className="h-full origin-left" style={{ scaleX, background: accent }} />
    </div>
  );
}

function Dots({ activeIndex, total, accent, detailed }: { activeIndex: MotionValue<number>; total: number; accent: string; detailed: boolean }) {
  const [current, setCurrent] = useState(0);
  useMotionValueEvent(activeIndex, "change", (v) => setCurrent(Math.min(total - 1, detailed ? Math.floor(v + 0.001) : Math.round(v))));
  return (
    <div className={`absolute left-1/2 z-[60] flex -translate-x-1/2 items-center gap-[6px] ${detailed ? "bottom-[calc(env(safe-area-inset-bottom)+5rem)] sm:bottom-6" : "bottom-6"}`}>
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} className="h-[4px] rounded-full transition-all duration-300"
          style={{ width: i === current ? 20 : 5, opacity: i === current ? 1 : 0.28, background: accent }} />
      ))}
    </div>
  );
}

interface TripScrollJourneyProps {
  days:   TripDay[];
  accent: string;
}

function DayText({ day, accent, compact = false }: { day: TripDay; accent: string; compact?: boolean }) {
  return (
    <div className={compact ? "shrink-0 p-4 sm:p-5 lg:p-7 [@media(max-height:650px)]:p-3" : "p-5 sm:p-7 lg:p-8"}>
      <p className="text-sm font-bold" style={{ color: accent }}>Day {day.day} · {day.date}</p>
      <h3 className={`font-script font-bold leading-tight ${compact ? "mt-1 text-xl sm:text-2xl lg:text-3xl [@media(max-height:650px)]:text-lg" : "mt-2 text-2xl xl:text-4xl"}`}>{day.title}</h3>
      <p className={`font-medium text-white/70 ${compact ? "mt-1 text-xs sm:text-sm" : "mt-2 text-sm"}`}>{day.location}</p>
      <p className={`leading-relaxed text-white/90 ${compact ? "mt-3 text-sm lg:text-base [@media(max-height:650px)]:mt-2 [@media(max-height:650px)]:text-[13px]/[1.4]" : "mt-5 text-base"}`}>{day.detail?.description}</p>
      {day.detail?.note && <p className={`border-t border-white/15 leading-relaxed text-white/75 ${compact ? "mt-3 pt-2 text-xs sm:text-sm [@media(max-height:650px)]:mt-2 [@media(max-height:650px)]:text-xs/4" : "mt-5 pt-4 text-sm"}`}>{day.detail.note}</p>}
    </div>
  );
}

function DayList({ days, accent }: TripScrollJourneyProps) {
  return (
    <div className="mx-auto max-w-2xl px-5 py-12 motion-safe:hidden">
      <h2 className="mb-6 font-script text-3xl font-bold">Day-by-day itinerary</h2>
      <ol className="grid gap-5">
        {days.map((day) => {
          const photo = day.detail?.photo;
          return (
            <li key={day.day} className="overflow-hidden rounded-2xl border border-white/15 bg-[#151a19]">
              {photo && (
                <div className="relative aspect-[16/10]">
                  <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 680px) 632px, 100vw" className="object-cover" style={{ objectPosition: photo.position }} />
                  <DayNumber number={day.day} accent={accent} />
                </div>
              )}
              <DayText day={day} accent={accent} />
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function TripScrollJourney(props: TripScrollJourneyProps) {
  if (!props.days.some((day) => day.detail)) return <ScrollStack {...props} />;

  return (
    <section id="itinerary" aria-label="Day-by-day itinerary" className="scroll-mt-20">
      <DayList {...props} />
      <div className="hidden motion-safe:block">
        <ScrollStack {...props} detailed />
      </div>
    </section>
  );
}

function ScrollStack({ days, accent, detailed = false }: TripScrollJourneyProps & { detailed?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const activeIndex = useTransform(scrollYProgress, [0, 1], [0, days.length - 0.001]);

  const isMobile = useIsMobile();
  const [activeValue, setActiveValue] = useState(0);
  useMotionValueEvent(activeIndex, "change", (value) => {
    const index = detailed ? Math.floor(value + 0.001) : Math.round(value);
    setActiveValue(Math.min(days.length - 1, Math.max(0, index)));
  });

  // Derive a subtle background from the accent colour
  const hex = accent.replace("#", "");
  const r   = parseInt(hex.slice(0, 2), 16);
  const g   = parseInt(hex.slice(2, 4), 16);
  const b   = parseInt(hex.slice(4, 6), 16);
  const bg  = `
    radial-gradient(ellipse 55% 50% at 8% 55%,  rgba(${r},${g},${b},0.28) 0%, rgba(${r},${g},${b},0.09) 45%, transparent 70%),
    radial-gradient(ellipse 50% 55% at 65% 10%, rgba(${Math.min(r+40,255)},${Math.min(g+40,255)},${b},0.18) 0%, transparent 70%),
    radial-gradient(ellipse 45% 50% at 45% 40%, rgba(${r},${Math.min(g+30,255)},${Math.min(b+60,255)},0.14) 0%, transparent 70%),
    #0a0a0a
  `;

  return (
    <div ref={containerRef} style={{ height: `${days.length * SCROLL_PER_CARD}vh` }} className="relative">
      <div className="sticky top-0 h-[100dvh] overflow-hidden" style={{ contain: "strict", willChange: "transform", transform: "translateZ(0)" }}>

        {/* Background */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: bg }}>
          {!isMobile && <StarfieldCanvas opacity={0.45} />}
          {!isMobile && (
            <div className="absolute inset-0 opacity-[0.03]" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
              backgroundRepeat: "repeat", backgroundSize: "128px",
            }} />
          )}
        </div>

        {/* Header */}
        <div className="absolute top-16 inset-x-0 z-[70] flex flex-col items-center pointer-events-none">
          <p className="text-[10px] font-bold tracking-[0.3em] uppercase mb-1" style={{ color: accent }}>Day-by-Day</p>
          <h2 className="text-2xl sm:text-3xl font-script font-bold leading-none text-white">
            The <span className="italic" style={{ color: accent }}>Journey</span>
          </h2>
        </div>

        {/* Cards */}
        <div className={detailed ? "absolute inset-x-0 top-28 bottom-24 sm:bottom-10" : "absolute inset-0"}>
          {days.map((day, i) => {
            if (Math.abs(i - activeValue) > RENDER_WINDOW) return null;
            return (
              <StackCard key={day.day} day={day} index={i} activeIndex={activeIndex} activeValue={activeValue} accent={accent} isMobile={isMobile} />
            );
          })}
        </div>

        <ProgressBar activeIndex={activeIndex} total={days.length} accent={accent} />
        <Dots        activeIndex={activeIndex} total={days.length} accent={accent} detailed={detailed} />
      </div>
    </div>
  );
}
