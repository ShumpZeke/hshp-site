"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function Campus() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.05, 1, 1.05]);

  return (
    <section ref={ref} className="relative h-[90vh] overflow-hidden bg-navy-deep">
      <motion.div style={{ y, scale, willChange: "transform" }} className="absolute inset-0">
        <Image src="/campus/aerial.jpg" alt="HSHP aerial view" fill className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/30 to-navy-deep/60" />
      <div className="relative h-full max-w-7xl mx-auto px-6 flex items-end pb-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-cream max-w-2xl"
        >
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-6">
            / 130 Howard Hill Drive
          </div>
          <h2 className="font-display text-5xl md:text-7xl leading-[0.95]">
            Built for <span className="italic">ambition.</span>
          </h2>
          <p className="mt-6 text-cream/70 text-lg leading-relaxed">
            22 classrooms, an administrative suite, and a campus designed around the
            health sciences — set on 130 Howard Hill Drive in Orangeburg.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
