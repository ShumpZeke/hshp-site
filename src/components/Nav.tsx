"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";

const links = [
  { href: "#about", label: "About" },
  { href: "#admissions", label: "Admissions" },
  { href: "#early-college", label: "Early College" },
  { href: "#programs", label: "Programs" },
  { href: "#media", label: "Media" },
  { href: "#directory", label: "Directory" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const { scrollY } = useScroll();
  const bg = useTransform(scrollY, [0, 80], ["rgba(10,31,68,0)", "rgba(10,31,68,0.85)"]);
  const blur = useTransform(scrollY, [0, 80], ["blur(0px)", "blur(16px)"]);
  const pad = useTransform(scrollY, [0, 80], ["1.25rem", "0.75rem"]);

  return (
    <motion.header
      style={{ background: bg, backdropFilter: blur, paddingTop: pad, paddingBottom: pad }}
      className="fixed top-0 inset-x-0 z-50 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between text-cream">
        <Link href="#top" className="font-display text-xl tracking-tight">
          HSHP<span className="text-gold">.</span>
        </Link>
        <nav className="hidden md:flex gap-8 text-sm">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative group uppercase tracking-widest text-xs"
            >
              {l.label}
              <span className="absolute left-0 -bottom-1 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" />
            </a>
          ))}
        </nav>
        <a
          href="#admissions"
          className="text-xs uppercase tracking-widest bg-gold text-navy-deep px-4 py-2 rounded-full font-medium hover:bg-cream transition-colors"
        >
          Apply
        </a>
      </div>
    </motion.header>
  );
}
