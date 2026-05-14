"use client";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="relative bg-cream py-32 md:py-48 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-6">/ Visit</div>
          <h2 className="font-display text-5xl md:text-8xl leading-[0.9] text-navy">
            Come see what <br />
            <span className="italic">a Warrior</span> looks like.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          <Card icon={<MapPin />} t="Campus" d={["130 Howard Hill Drive", "Orangeburg, SC 29118"]} />
          <Card icon={<Phone />} t="Phone" d={["(803) 599-0467"]} />
          <Card icon={<Mail />} t="Email" d={["hshp@hshpsc.org"]} />
          <Card icon={<Clock />} t="Hours" d={["Mon–Fri", "8 AM – 4 PM"]} />
        </div>

        <div className="mt-24 text-center">
          <a
            href="#admissions"
            className="group inline-flex items-center gap-4 bg-navy text-cream px-10 py-5 rounded-full hover:bg-gold hover:text-navy-deep transition-all"
          >
            <span className="uppercase tracking-widest text-sm">Apply now</span>
            <span className="w-8 h-px bg-cream group-hover:bg-navy-deep group-hover:w-16 transition-all" />
          </a>
        </div>

        <footer className="mt-32 pt-8 border-t border-navy/10 text-xs text-ink/40 flex flex-wrap justify-between gap-4">
          <span>© {new Date().getFullYear()} Orangeburg High School for Health Professions</span>
          <span>Limestone Charter Association · Warriors 🛡️</span>
        </footer>
      </div>
    </section>
  );
}

function Card({ icon, t, d }: { icon: React.ReactNode; t: string; d: string[] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -6 }}
      className="p-8 rounded-2xl border border-navy/10 bg-white/50 backdrop-blur"
    >
      <div className="text-gold mb-4">{icon}</div>
      <div className="text-xs uppercase tracking-widest text-ink/40 mb-2">{t}</div>
      {d.map((line) => (
        <div key={line} className="font-display text-lg text-navy leading-snug">
          {line}
        </div>
      ))}
    </motion.div>
  );
}
