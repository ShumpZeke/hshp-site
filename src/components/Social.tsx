"use client";
import { motion } from "framer-motion";

const FB = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z"/></svg>
);
const IG = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...p}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
);
const YT = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M23 7.5a3 3 0 0 0-2.1-2.1C19 5 12 5 12 5s-7 0-8.9.4A3 3 0 0 0 1 7.5C.6 9.4.6 12 .6 12s0 2.6.4 4.5A3 3 0 0 0 3.1 18.6C5 19 12 19 12 19s7 0 8.9-.4A3 3 0 0 0 23 16.5c.4-1.9.4-4.5.4-4.5s0-2.6-.4-4.5zM9.8 15.4V8.6L15.7 12l-5.9 3.4z"/></svg>
);

const channels = [
  {
    icon: <FB className="w-8 h-8" />,
    name: "Facebook",
    handle: "@HSHPWarriors",
    href: "https://www.facebook.com/HSHPWarriors/",
    latest: "Live-streamed our 2026 lottery selection",
    color: "from-blue-500/20 to-blue-700/20",
  },
  {
    icon: <IG className="w-8 h-8" />,
    name: "Instagram",
    handle: "@hshpwarriors2012",
    href: "https://www.instagram.com/hshpwarriors2012",
    latest: "Daily student moments, club spotlights, announcements",
    color: "from-pink-500/20 to-purple-700/20",
  },
  {
    icon: <YT className="w-8 h-8" />,
    name: "YouTube",
    handle: "@hshpwarriors6813",
    href: "https://www.youtube.com/@hshpwarriors6813",
    latest: "2025 commencement now streaming",
    color: "from-red-500/20 to-red-700/20",
  },
];

export default function Social() {
  return (
    <section id="social" className="relative bg-cream py-32 md:py-48 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-20">
          <div className="max-w-xl">
            <div className="text-xs uppercase tracking-[0.3em] text-gold mb-6">/ Stay Connected</div>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95] text-navy">
              Follow the <span className="italic">Warriors.</span>
            </h2>
          </div>
          <p className="max-w-sm text-ink/60">
            Daily announcements, student wins, and live coverage of every big moment.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {channels.map((c, i) => (
            <motion.a
              key={c.name}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className={`group relative p-8 rounded-3xl overflow-hidden bg-gradient-to-br ${c.color} border border-navy/10`}
            >
              <div className="absolute inset-0 bg-white/70 group-hover:bg-white/40 transition-colors" />
              <div className="relative flex flex-col h-full min-h-[220px]">
                <div className="text-navy mb-6">{c.icon}</div>
                <div className="font-display text-3xl text-navy mb-1">{c.name}</div>
                <div className="text-sm text-ink/50 mb-6">{c.handle}</div>
                <div className="mt-auto">
                  <div className="text-xs uppercase tracking-widest text-gold mb-2">Latest</div>
                  <p className="text-sm text-navy leading-snug">{c.latest}</p>
                </div>
                <div className="absolute top-0 right-0 w-8 h-8 text-ink/30 group-hover:text-gold group-hover:rotate-45 transition-all">
                  ↗
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-12 text-center text-sm text-ink/50"
        >
          Tag <span className="text-gold font-medium">#HSHPWarriors</span> to be featured.
        </motion.div>
      </div>
    </section>
  );
}
