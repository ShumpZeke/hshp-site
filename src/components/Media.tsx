"use client";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

const videos = [
  { id: "NyJDmxuzPX8", title: "HSHP — The #1 School in Orangeburg", tag: "Feature" },
  { id: "1CoA5DxU21w", title: "Virtual Reality Simulation", tag: "Tech" },
  { id: "Ctczic6BovE", title: "Medical Mavericks — Trailer", tag: "Series" },
  { id: "hMmlD5o6UGI", title: "Medical Mavericks — Episode 1", tag: "Series" },
  { id: "wfSXCkY6l10", title: "High School for Health Professions", tag: "Tour" },
  { id: "XWPLClE3QHg", title: "Commencement 2025", tag: "Graduation" },
];

export default function Media() {
  return (
    <section id="media" className="relative bg-navy-deep text-cream py-32 md:py-48 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-20">
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-6">/ Media</div>
          <h2 className="font-display text-5xl md:text-7xl leading-[0.95]">
            See us <span className="italic text-gold">in motion.</span>
          </h2>
          <p className="mt-6 text-cream/60">
            From classroom moments to commencement — a visual record of the Warrior story.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((v, i) => (
            <motion.a
              key={v.id}
              href={`https://www.youtube.com/watch?v=${v.id}`}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative aspect-video rounded-2xl overflow-hidden bg-navy border border-cream/10"
            >
              <img
                src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                alt={v.title}
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/40 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-gold/90 text-navy-deep flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="w-6 h-6 ml-1" fill="currentColor" />
                </div>
              </div>
              <div className="absolute bottom-0 inset-x-0 p-6">
                <div className="text-xs uppercase tracking-widest text-gold mb-2">{v.tag}</div>
                <h3 className="font-display text-xl leading-snug">{v.title}</h3>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
