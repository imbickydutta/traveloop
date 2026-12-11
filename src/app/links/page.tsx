import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Phone, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { socialLinks } from "@/components/shared/social-links";
import { whatsappUrl } from "@/data/departures";

export const metadata: Metadata = {
  title: "Links & Contact",
  description: "Get in touch with Bidesh & Beyond, follow us on Instagram and Facebook, or explore our upcoming small-group trips.",
  alternates: { canonical: "/links" },
  openGraph: {
    title: "Bidesh & Beyond | Links & Contact",
    description: "Discover our small-group trips and get in touch.",
    images: ["/images/trips/2027/vietnam.jpg"],
  },
};

const whatsapp = whatsappUrl("Hi Bidesh & Beyond! I found you through your links page and would love to know more about your upcoming group trips.");
const contactLinks = [
  { label: "Call us", href: "tel:+917001723202", detail: "+91 70017 23202", Icon: Phone },
  ...[...socialLinks].reverse().map((link) => ({
    ...link,
    label: link.label === "Email" ? "Email us" : link.label,
    detail: {
      Email: "bideshandbeyond@gmail.com",
      Instagram: "@bideshandbeyond",
      Facebook: "Bidesh and Beyond",
    }[link.label],
  })),
];

export default function ContactLinksPage() {
  return (
    <main className="relative isolate min-h-[100svh] overflow-hidden bg-[#0a0a0a] px-5 pb-10 pt-10 text-white sm:px-8 sm:pb-14 sm:pt-14">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-20 h-[27rem] sm:h-[32rem]">
        <Image
          src="/images/trips/2027/vietnam.jpg"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover object-[50%_43%]"
        />
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[27rem] bg-[linear-gradient(to_bottom,rgba(10,10,10,.28),rgba(10,10,10,.66)_45%,#0a0a0a_100%)] sm:h-[32rem]" />

      <div className="mx-auto w-full max-w-[30rem]">
        <header className="mb-7 text-center sm:mb-9">
          <Link href="/" aria-label="Bidesh and Beyond home" className="mx-auto mb-4 grid size-[5.5rem] place-items-center rounded-full border border-[#e8b84b]/60 bg-[#10100d]/90 shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e8b84b] sm:size-24">
            <Image src="/images/brand/logo-gold-icon.png" alt="" width={64} height={64} className="size-16 object-contain" />
          </Link>
          <h1 className="font-script text-3xl font-bold leading-tight sm:text-5xl">Bidesh &amp; Beyond</h1>
          <p className="mt-2 text-sm text-white/85 sm:text-base">Small-group trips, typically 12–16 travellers.</p>
        </header>

        <nav aria-label="Contact and social links">
          <a
            href={whatsapp}
            className="group flex min-h-[4.25rem] items-center gap-3 rounded-2xl bg-[#25d366] px-4 py-3 text-[#071a10] shadow-[0_12px_40px_rgba(37,211,102,0.2)] transition-colors hover:bg-[#49df80] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25d366]"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-black/10">
              <WhatsappLogo size={25} weight="fill" aria-hidden="true" />
            </span>
            <span className="flex-1">
              <span className="block text-base font-bold">Chat on WhatsApp</span>
              <span className="block text-sm text-[#092b1b]">Ask about upcoming trips</span>
            </span>
            <ArrowUpRight size={18} weight="bold" className="shrink-0" aria-hidden="true" />
          </a>

          <ul className="mt-3 space-y-2.5">
            {contactLinks.map(({ label, href, detail, Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  className="flex min-h-[3.75rem] items-center gap-3 rounded-xl border border-white/15 bg-[#151515]/95 px-4 py-2.5 transition-colors hover:border-[#e8b84b]/70 hover:bg-[#1d1b15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8b84b]"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#e8b84b]/10 text-[#e8b84b]">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">{label}</span>
                    <span className="block break-words text-xs text-white/70 sm:text-sm">{detail}</span>
                  </span>
                  <ArrowUpRight size={15} className="shrink-0 text-white/60" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="/trips"
          className="mt-5 flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#e8b84b]/50 bg-[#e8b84b]/5 px-4 py-2 text-sm font-semibold text-[#e8b84b] transition-colors hover:bg-[#e8b84b]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8b84b]"
        >
          Browse upcoming trips <ArrowRight size={16} weight="bold" aria-hidden="true" />
        </Link>
      </div>
    </main>
  );
}
