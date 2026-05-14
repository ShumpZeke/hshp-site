"use client";
import { motion } from "framer-motion";

const board = [
  { n: "Henry Jenkins", r: "Chairman", since: 2019 },
  { n: "Dr. Verlie Tisdale", r: "Vice Chairman", since: 2021 },
  { n: "Diedra Sharrow", r: "Secretary", since: 2023 },
  { n: "Yanet Claxton", r: "Treasurer", since: 2023 },
  { n: "Tonya Davis", r: "Member", since: 2023 },
  { n: "Daryl Brockington", r: "Member", since: 2023 },
  { n: "Dr. James Stroman", r: "Member", since: 2024 },
  { n: "Dr. Devin Randolph", r: "Member", since: 2024 },
  { n: "Montez Haynes", r: "Member", since: 2025 },
];

export default function Board() {
  return (
    <section id="board" className="relative bg-cream py-32 md:py-48 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-20">
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-6">/ Board of Trustees</div>
          <h2 className="font-display text-5xl md:text-7xl leading-[0.95] text-navy">
            Governance with <br />
            <span className="italic">conviction.</span>
          </h2>
        </div>
        <div className="border-t border-navy/10">
          {board.map((b, i) => (
            <motion.div
              key={b.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
              className="group grid grid-cols-12 items-center gap-4 py-6 border-b border-navy/10 hover:bg-navy hover:text-cream transition-colors cursor-default px-4 -mx-4"
            >
              <div className="col-span-1 font-display text-gold text-2xl">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="col-span-6 font-display text-2xl md:text-3xl text-navy group-hover:text-cream transition-colors">
                {b.n}
              </div>
              <div className="col-span-3 text-xs uppercase tracking-widest text-ink/50 group-hover:text-gold transition-colors">
                {b.r}
              </div>
              <div className="col-span-2 text-right text-sm text-ink/40 group-hover:text-cream/70 transition-colors">
                Since {b.since}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
