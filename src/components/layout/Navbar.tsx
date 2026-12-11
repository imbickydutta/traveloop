"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import BrandReveal from "@/components/home/BrandReveal";
import { socialLinks } from "@/components/shared/social-links";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Trips", href: "/trips" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [mobileOpen, setMobileOpen]   = useState(false);
  // On home: starts hidden, reveals once user scrolls past 10px (synced with BrandReveal).
  // Off home: BrandReveal is suppressed, so the small navbar logo must show immediately.
  const [brandVisible, setBrandVisible] = useState(!isHome);

  useEffect(() => {
    // Sync state when navigating between home and other routes.
    setBrandVisible(!isHome);
  }, [isHome]);

  useEffect(() => {
    // Only the home page has a scroll-driven brand reveal. Off-home, the small
    // logo is always shown, so we don't need (or want) to flip it on scroll.
    if (!isHome) return;

    const onScroll = (e: Event) => {
      const t = e.target;
      // Only respond to scrolls from the actual page scroll container — ignore
      // scroll events from textareas, dropdowns, or any other scrollable
      // element whose scrollTop would otherwise be treated as the page's.
      let scrollY: number;
      if (t === document || t === document.documentElement || t === document.body) {
        scrollY = window.scrollY;
      } else if (t instanceof HTMLElement && t.tagName === "MAIN") {
        scrollY = t.scrollTop;
      } else {
        return;
      }
      setBrandVisible(scrollY > 10);
    };
    document.addEventListener("scroll", onScroll, { passive: true, capture: true });
    return () => document.removeEventListener("scroll", onScroll, { capture: true });
  }, [isHome]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      {/* ── Brand reveal — only animates on the home page ── */}
      <BrandReveal hidden={mobileOpen || !isHome} />

      {/* ── Header — z-[65] so it always sits above the mobile overlay ── */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-[65]"
        style={{
          background:           "transparent",
          borderBottom:         "none",
          transition:           "none",
        }}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

          {/* Logo — fades in once BrandReveal's hero logo fades out */}
          <Link href="/" className="flex items-center gap-2 group" aria-label="Bidesh and Beyond home">
            <motion.span
              className="flex items-center gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: brandVisible ? 1 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src="/images/brand/logo-gold-icon.png"
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 object-contain"
              />
              <span
                className="font-script text-white whitespace-nowrap"
                style={{ fontSize: "1.05rem", letterSpacing: "-0.01em" }}
              >
                Bidesh and Beyond
              </span>
            </motion.span>
          </Link>

          {/* Desktop Nav Links */}
          <ul className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-white/70 hover:text-white transition-colors duration-200 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#00e676] transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-2 md:flex lg:gap-3">
            <SocialIcons />
            <a
              href="https://wa.me/917001347896"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#25d366] hover:bg-[#1ebe59] text-white text-sm font-semibold px-4 py-2 rounded-full transition-all duration-200 hover:shadow-[0_0_20px_rgba(37,211,102,0.4)]"
            >
              <WhatsAppIcon />
              WhatsApp Us
            </a>
          </div>

          {/* Mobile hamburger → X morphing button */}
          <button
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
          >
            <svg
              viewBox="0 0 22 22"
              width={22}
              height={22}
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
            >
              <motion.line
                x1="2" y1="5" x2="20" y2="5"
                animate={mobileOpen ? { x1: 3, y1: 3, x2: 19, y2: 19 } : { x1: 2, y1: 5, x2: 20, y2: 5 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              />
              <motion.line
                x1="2" y1="11" x2="20" y2="11"
                animate={{ opacity: mobileOpen ? 0 : 1, scaleX: mobileOpen ? 0 : 1 }}
                style={{ originX: "50%", originY: "50%" }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
              />
              <motion.line
                x1="2" y1="17" x2="20" y2="17"
                animate={mobileOpen ? { x1: 3, y1: 19, x2: 19, y2: 3 } : { x1: 2, y1: 17, x2: 20, y2: 17 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              />
            </svg>
          </button>
        </nav>
      </motion.header>

      {/* ── Mobile Menu Overlay — z-[55] (above BrandReveal z-45, below header z-65) ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-menu"
            aria-label="Mobile menu"
            className="fixed inset-0 z-[55] flex flex-col overflow-y-auto bg-[#0a0a0a] px-6 pb-6 pt-20 md:hidden"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
          >
            <ul className="flex flex-col gap-6 mt-8">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, ease: "easeOut" }}
                >
                  <Link
                    href={link.href}
                    className="text-3xl font-bold text-white hover:text-[#00e676] transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <motion.div
              className="mt-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <a
                href="https://wa.me/917001347896"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#25d366] text-white text-base font-semibold px-6 py-4 rounded-full w-full"
                onClick={() => setMobileOpen(false)}
              >
                <WhatsAppIcon />
                WhatsApp Us
              </a>
              <div className="mt-6 flex justify-center">
                <SocialIcons onNavigate={() => setMobileOpen(false)} />
              </div>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

function SocialIcons({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <ul aria-label="Social and email links" className="flex items-center gap-2 md:gap-1.5">
      {socialLinks.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            onClick={onNavigate}
            className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white/85 transition-colors hover:border-[#e8b84b]/70 hover:text-[#e8b84b] focus-visible:outline-2 focus-visible:outline-[#e8b84b] md:size-9"
          >
            <Icon size={19} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.117 1.524 5.847L.057 23.882l6.198-1.626A11.93 11.93 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.794 9.794 0 01-5.003-1.373l-.358-.214-3.716.975.991-3.624-.233-.372A9.789 9.789 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182 17.43 2.182 21.818 6.57 21.818 12S17.43 21.818 12 21.818z" />
    </svg>
  );
}
