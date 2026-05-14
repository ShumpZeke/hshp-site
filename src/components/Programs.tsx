"use client";
import { motion } from "framer-motion";
import { Stethoscope, Cpu, Trophy, Microscope, Users, Wrench } from "lucide-react";

const programs = [
  { icon: <Stethoscope />, t: "Healthcare Career Academy (HCCA)", d: "Direct pipeline into nursing, EMT, and allied health certifications." },
  { icon: <Trophy />, t: "HOSA — Future Health Professionals", d: "National competition prep in clinical skills, medical knowledge, and leadership." },
  { icon: <Microscope />, t: "Virtual Reality Simulation Lab", d: "Hands-on practice with anatomy, procedures, and clinical scenarios in VR." },
  { icon: <Cpu />, t: "Robotics & NSBE", d: "STEM competition teams + the National Society of Black Engineers chapter." },
  { icon: <Wrench />, t: "HSHP Motorsports", d: "Student-led motorsports team building, engineering, and racing experience." },
  { icon: <Users />, t: "FBLA & Student Government", d: "Future Business Leaders of America + a thriving student-led SGA." },
];

export default function Programs() {
  return (
    <section id="programs" className="relative bg-navy text-cream py-32 md:py-48 overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 right-1/3 w-[40rem] h-[40rem] bg-gold blur-[140px] rounded-full" />
      </div>
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-20">
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-6">/ Programs</div>
          <h2 className="font-display text-5xl md:text-7xl leading-[0.95]">
            More than <span className="italic text-gold">classrooms.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((p, i) => (
            <motion.div
              key={p.t}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              whileHover={{ y: -6 }}
              data-cursor="hover"
              className="group p-8 rounded-2xl border border-cream/10 bg-navy-deep/40 hover:bg-navy-deep hover:border-gold/40 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-gold/10 text-gold flex items-center justify-center mb-6 group-hover:bg-gold group-hover:text-navy-deep transition-colors">
                {p.icon}
              </div>
              <h3 className="font-display text-xl mb-3">{p.t}</h3>
              <p className="text-sm text-cream/60 leading-relaxed">{p.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
