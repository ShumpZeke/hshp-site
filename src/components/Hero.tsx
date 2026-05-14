"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDown } from "lucide-react";

const words = ["Employed.", "Enrolled.", "Enlisted."];
const ticker = [
  "#1 in Orangeburg",
  "$100 for every perfect EOC",
  "Early College Program",
  "HOSA · FBLA · NSBE",
  "VR Simulation Lab",
  "HSHP Motorsports",
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen bg-navy-deep text-cream overflow-hidden"
    >
      <div className="absolute inset-0">
        <Image
          src="/campus/facade.jpg"
          alt="HSHP campus"
          fill
          priority
          className="object-cover opacity-40"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/70 via-navy-deep/80 to-navy-deep" />

      <div className="absolute inset-0">
        <div className="absolute -top-32 -left-32 w-[45rem] h-[45rem] bg-gold/15 blur-[120px] rounded-full pulse-glow" />
        <div className="absolute bottom-20 right-0 w-[40rem] h-[40rem] bg-mint/15 blur-[120px] rounded-full pulse-glow" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/3 right-1/4 w-[30rem] h-[30rem] bg-gold-soft/10 blur-[100px] rounded-full pulse-glow" style={{ animationDelay: "1s" }} />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 pt-40 pb-32 min-h-screen flex flex-col justify-between">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-gold-soft"
        >
          <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
          Orangeburg · South Carolina · Est. 2012
        </motion.div>

        <div className="max-w-4xl">
          <h1 className="font-display text-[clamp(3rem,9vw,9rem)] leading-[0.9] font-light">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.4, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="block italic font-normal bg-shimmer"
              >
                Where
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.55, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                futures
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.7, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                take shape.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="mt-8 max-w-xl text-lg text-cream/80 font-light leading-relaxed"
          >
            HSHP is Orangeburg's public charter high school — rigorous academics,
            real college credit, and the kind of campus where students lead.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            {words.map((w) => (
              <span
                key={w}
                className="px-5 py-2 rounded-full border border-gold/40 text-gold text-sm tracking-wider font-display italic backdrop-blur-md bg-navy-deep/30"
              >
                {w}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#admissions"
              data-cursor="hover"
              className="group inline-flex items-center gap-3 bg-gold text-navy-deep px-6 py-3 rounded-full uppercase tracking-widest text-xs font-medium hover:bg-cream transition-colors"
            >
              Apply for 2027
              <span className="inline-block group-hover:translate-x-1 transition-transform">→</span>
            </a>
            <a
              href="#media"
              data-cursor="hover"
              className="inline-flex items-center gap-3 border border-cream/30 text-cream px-6 py-3 rounded-full uppercase tracking-widest text-xs font-medium hover:bg-cream hover:text-navy-deep transition-colors"
            >
              Watch the tour
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-cream/50"
        >
          <ArrowDown className="w-4 h-4 animate-bounce" />
          Scroll
        </motion.div>
      </div>

      <div className="absolute bottom-0 inset-x-0 z-30 pointer-events-none">
        <div className="flex overflow-hidden whitespace-nowrap py-3 border-t border-gold/30 bg-navy-deep/60 backdrop-blur">
          <div className="flex animate-marquee gap-12 text-sm text-gold/90 font-medium">
            {[...ticker, ...ticker].map((t, i) => (
              <span key={i} className="flex items-center gap-12">
                <span>{t}</span>
                <span className="text-gold/40">/</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
