"use client";
import { motion } from "framer-motion";
import { GraduationCap, Clock, Award, TrendingUp } from "lucide-react";

const benefits = [
  { icon: <Award />, t: "Associate's Degree", d: "Graduate high school with college credit — or a full associate's degree in hand." },
  { icon: <Clock />, t: "Two Years Saved", d: "Skip the first two years of college coursework and the tuition that comes with them." },
  { icon: <TrendingUp />, t: "Real Head Start", d: "Enter university as a junior, or step straight into a healthcare credential program." },
  { icon: <GraduationCap />, t: "On-Campus Path", d: "College-level instruction integrated into the HSHP day — no extra commute, no extra cost." },
];

export default function EarlyCollege() {
  return (
    <section
      id="early-college"
      className="relative bg-gradient-to-b from-navy to-navy-deep text-cream py-32 md:py-48 overflow-hidden"
    >
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/3 left-0 w-[40rem] h-[40rem] bg-mint blur-[140px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[35rem] h-[35rem] bg-gold blur-[140px] rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-12 items-start mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-7"
          >
            <div className="text-xs uppercase tracking-[0.3em] text-gold mb-6">
              / Early College Program
            </div>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95]">
              Graduate <span className="italic text-gold">twice.</span> <br />
              Once with your diploma. <br />
              Once with your degree.
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="md:col-span-5 md:col-start-8 md:mt-12 text-lg text-cream/70 leading-relaxed"
          >
            HSHP's Warriors Early College Program lets students earn college credit —
            or a full associate's degree — alongside their high school diploma. It's
            a serious head start in health science, built into the school day.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-cream/10 border border-cream/10 rounded-3xl overflow-hidden">
          {benefits.map((b, i) => (
            <motion.div
              key={b.t}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group bg-navy-deep p-8 hover:bg-navy transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-gold/10 text-gold flex items-center justify-center mb-6 group-hover:bg-gold group-hover:text-navy-deep transition-colors">
                {b.icon}
              </div>
              <h3 className="font-display text-xl mb-3">{b.t}</h3>
              <p className="text-sm text-cream/60 leading-relaxed">{b.d}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 p-8 rounded-2xl border border-gold/30 bg-gold/5"
        >
          <div>
            <div className="text-xs uppercase tracking-widest text-gold mb-2">
              Eligibility & enrollment
            </div>
            <p className="text-cream/80 max-w-xl">
              Open to enrolled HSHP students who meet program criteria. Resources for
              the Accuplacer placement test and D2L login are available in our
              Resources section.
            </p>
          </div>
          <a
            href="#resources"
            data-cursor="hover"
            className="shrink-0 inline-flex items-center gap-3 bg-gold text-navy-deep px-6 py-3 rounded-full uppercase tracking-widest text-xs font-medium hover:bg-cream transition-colors"
          >
            View Resources
            <span aria-hidden>→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
