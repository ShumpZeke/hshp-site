"use client";
import { motion } from "framer-motion";

const steps = [
  { n: "01", t: "Eligibility", d: "Open to all 9–12 students across South Carolina. Attend an info session to learn more." },
  { n: "02", t: "Application", d: "A simple one-page application. No admissions test required. Must be postmarked by deadline." },
  { n: "03", t: "Lottery", d: "Random public lottery if applications exceed grade-level availability. Live-streamed on Facebook." },
  { n: "04", t: "Success", d: "Selected students join a thriving, student-led learning environment built for ambition." },
];

export default function Admissions() {
  return (
    <section id="admissions" className="relative bg-cream py-32 md:py-48 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-20">
          <div className="max-w-xl">
            <div className="text-xs uppercase tracking-[0.3em] text-gold mb-6">/ Admissions</div>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95] text-navy">
              Become a <span className="italic">Warrior.</span>
            </h2>
          </div>
          <div className="max-w-sm">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-ink/50 font-medium">
              <span className="w-2 h-2 bg-ink/30 rounded-full" />
              2026 lottery — closed
            </div>
            <div className="font-display text-3xl text-navy mt-2">
              Next window: Spring 2027
            </div>
            <p className="text-ink/60 text-sm mt-2">
              The May 2, 2026 lottery has been completed. Join our waitlist or follow
              us for the next application cycle announcement.
            </p>
            <a
              href="#contact"
              data-cursor="hover"
              className="inline-flex items-center gap-2 mt-4 text-xs uppercase tracking-widest text-gold font-medium hover:text-navy transition-colors"
            >
              Join the waitlist <span aria-hidden>→</span>
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-px bg-navy/10 border border-navy/10 rounded-3xl overflow-hidden">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              data-cursor="hover"
              className="group relative bg-cream p-8 hover:bg-navy hover:text-cream transition-colors duration-500 cursor-default"
            >
              <div className="font-display text-5xl text-gold">{s.n}</div>
              <h3 className="font-display text-2xl mt-6 mb-3">{s.t}</h3>
              <p className="text-sm leading-relaxed opacity-70 group-hover:opacity-90">{s.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
