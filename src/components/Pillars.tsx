"use client";
import { motion } from "framer-motion";

const pillars = [
  {
    n: "01",
    t: "Achievement",
    d: "Academically oriented preparation — our students leave HSHP college and career-ready, understanding the importance of learning today to prepare for earning tomorrow.",
  },
  {
    n: "02",
    t: "Excellence",
    d: "High expectations. Students are held to rigorous standards that promote growth for every learner and accountability for outcomes.",
  },
  {
    n: "03",
    t: "Innovation",
    d: "Thoroughly researched implementation of creative strategies and methodologies — cutting-edge instruction in the health sciences.",
  },
];

export default function Pillars() {
  return (
    <section id="pillars" className="relative bg-navy text-cream py-32 md:py-48 overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] bg-gold/10 blur-[140px] rounded-full" />
      </div>
      <div className="absolute right-0 top-0 w-[40%] h-full opacity-30 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] rounded-full border border-gold/30 animate-[spin_30s_linear_infinite]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[20rem] h-[20rem] rounded-full border border-mint/20 animate-[spin_20s_linear_infinite_reverse]" />
      </div>
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-20">
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-6">/ Approach</div>
          <h2 className="font-display text-5xl md:text-7xl leading-[0.95]">
            Three pillars. <br />
            <span className="italic text-gold">One promise.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((p, i) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className="group relative p-8 border border-cream/10 rounded-2xl bg-navy-deep/40 backdrop-blur hover:border-gold/40 transition-colors"
            >
              <div className="font-display text-7xl text-gold/30 group-hover:text-gold/60 transition-colors">
                {p.n}
              </div>
              <h3 className="font-display text-3xl mt-4 mb-4">{p.t}</h3>
              <p className="text-cream/60 leading-relaxed text-sm">{p.d}</p>
              <div className="absolute bottom-0 left-0 h-px w-0 bg-gold group-hover:w-full transition-all duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
