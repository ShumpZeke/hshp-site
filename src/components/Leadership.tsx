"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const team = [
  { n: "Derwin J. Farr", r: "Executive Director / Principal", img: "/leadership/farr.jpg", featured: true },
  { n: "Shanna White", r: "Curriculum & Instruction", img: "/leadership/white.jpg" },
  { n: "Rahn Scott", r: "Early College Director", img: "/leadership/scott.jpg" },
  { n: "Heath Owen", r: "Special Education / Federal Programs", img: "/leadership/owen.jpg" },
  { n: "Angelia Fersner", r: "Professional School Counselor", img: "/leadership/fersner.jpg" },
  { n: "Kimberly Haigler", r: "Professional School Counselor", img: "/leadership/haigler.jpg" },
  { n: "Vernell Keitt-Capers", r: "Career Readiness Coordinator", img: "/leadership/keitt-capers.jpg" },
  { n: "Dr. Lana Williams", r: "Title IX Coordinator", img: "/leadership/williams.jpg" },
];

function Avatar({ src, name }: { src: string; name: string }) {
  const [errored, setErrored] = useState(false);
  if (errored) {
    return (
      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold to-mint flex items-center justify-center text-navy-deep font-display text-lg">
        {name.split(" ").map((p) => p[0]).slice(0, 2).join("")}
      </div>
    );
  }
  return (
    <div className="w-16 h-16 rounded-full overflow-hidden ring-2 ring-gold/40">
      <Image
        src={src}
        alt={name}
        width={120}
        height={120}
        onError={() => setErrored(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
}

export default function Leadership() {
  return (
    <section
      id="leadership"
      className="relative bg-navy-deep text-cream py-32 md:py-48 overflow-hidden"
    >
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[30rem] h-[30rem] bg-gold blur-[120px] rounded-full pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-[25rem] h-[25rem] bg-mint blur-[100px] rounded-full pulse-glow" style={{ animationDelay: "2s" }} />
      </div>
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-20">
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-6">/ Leadership</div>
          <h2 className="font-display text-5xl md:text-7xl leading-[0.95]">
            The people behind <br />
            <span className="italic text-gold">the promise.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-cream/10 border border-cream/10 rounded-2xl overflow-hidden">
          {team.map((p, i) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group bg-navy-deep p-8 hover:bg-navy transition-colors min-h-[200px] flex flex-col justify-end"
            >
              <div className="mb-6 group-hover:scale-105 transition-transform origin-left">
                <Avatar src={p.img} name={p.n} />
              </div>
              <h3 className="font-display text-xl">{p.n}</h3>
              <p className="text-xs uppercase tracking-widest text-cream/50 mt-2">{p.r}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
