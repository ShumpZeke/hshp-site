"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const clubs = [
  "HOSA", "FBLA", "NSBE", "Student Government", "Robotics", "Royal Court",
  "Warrior Gaming", "Garden Club", "Anime Club", "Yearbook", "HCCA",
  "Knights of the Sound-table", "Royal S.H.E.I.L.D.",
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section id="about" ref={ref} className="relative bg-cream py-32 md:py-48 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-12 items-start">
        <motion.div
          style={{ y }}
          className="md:col-span-5 md:sticky md:top-32"
        >
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-6">/ About</div>
          <h2 className="font-display text-5xl md:text-7xl leading-[0.95] text-navy">
            A winning <span className="italic">education</span> for champions.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-7 md:col-start-7 space-y-8 text-lg text-ink/75 leading-relaxed"
        >
          <p>
            HSHP is devoted to excellence in teaching, learning, and developing leaders
            in the Orangeburg community and beyond — for every student, in every
            direction they choose to go.
          </p>
          <p>
            Founded in 2012 with seven classrooms and seventy-three students, HSHP now
            occupies a 22-classroom campus on Howard Hill Drive — serving grades 9–12
            with rigorous academics, professional mentoring, and an Early College
            program that lets students graduate with an associate's degree.
          </p>
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-navy/10">
            <Stat n="2012" l="Founded" />
            <Stat n="22" l="Classrooms" />
            <Stat n="9–12" l="Grades" />
          </div>
        </motion.div>
      </div>

      <div className="mt-32 relative">
        <div className="text-center text-xs uppercase tracking-[0.3em] text-ink/40 mb-8">
          Clubs & activities
        </div>
        <div className="flex overflow-hidden whitespace-nowrap">
          <div className="flex animate-marquee gap-12 font-display text-4xl md:text-6xl text-navy/80">
            {[...clubs, ...clubs].map((c, i) => (
              <span key={i} className="flex items-center gap-12">
                <span>{c}</span>
                <span className="text-gold">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div>
      <div className="font-display text-4xl text-navy">{n}</div>
      <div className="text-xs uppercase tracking-widest text-ink/50 mt-1">{l}</div>
    </div>
  );
}
