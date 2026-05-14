"use client";
import { motion } from "framer-motion";

export default function EOCBonus() {
  return (
    <section className="relative bg-gradient-to-br from-gold via-gold-soft to-mint text-navy-deep py-24 overflow-hidden">
      <div className="absolute inset-0 opacity-30 mix-blend-overlay">
        <div className="absolute top-0 left-1/4 w-[30rem] h-[30rem] bg-white blur-[100px] rounded-full" />
      </div>
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-4 text-center md:text-left"
          >
            <div className="font-display text-[10rem] leading-none">
              <span className="text-navy-deep">$</span>
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="inline-block"
              >
                100
              </motion.span>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-8"
          >
            <div className="text-xs uppercase tracking-[0.3em] mb-4 opacity-70">
              / Warriors Reward Program
            </div>
            <h2 className="font-display text-4xl md:text-6xl leading-[0.95]">
              Score a <span className="italic">100</span> on any EOC.{" "}
              <br className="hidden md:block" />
              Earn <span className="italic">$100</span> cash.
            </h2>
            <p className="mt-6 text-lg max-w-xl opacity-80 leading-relaxed">
              Perfect score on an End-of-Course exam? HSHP pays you for it. It's how we
              reward the grind — not just praise it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["English 2", "Algebra 1", "Biology", "U.S. History"].map((c) => (
                <span
                  key={c}
                  className="px-4 py-2 rounded-full bg-navy-deep/10 backdrop-blur text-sm font-medium"
                >
                  {c}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
