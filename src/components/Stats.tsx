"use client";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function Counter({ to, suffix = "", prefix = "" }: { to: number; suffix?: string; prefix?: string }) {
  const [v, setV] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1800;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(Math.round(to * eased));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, to]);
  return (
    <span ref={ref}>
      {prefix}
      {v}
      {suffix}
    </span>
  );
}

const stats = [
  { v: 100, l: "College / Career-Ready", s: "%", p: "" },
  { v: 60, l: "Transferable College Credits", s: "+", p: "" },
  { v: 13, l: "Clubs & Programs", s: "+", p: "" },
  { v: 1, l: "Ranked School in Orangeburg", s: "", p: "#" },
];

export default function Stats() {
  return (
    <section className="relative bg-navy text-cream py-32 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-[30rem] h-[30rem] bg-gold blur-[120px] rounded-full" />
      </div>
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="border-l border-gold/30 pl-6"
            >
              <div className="font-display text-6xl md:text-7xl text-gold">
                <Counter to={s.v} suffix={s.s} prefix={s.p} />
              </div>
              <div className="mt-3 text-xs uppercase tracking-[0.3em] text-cream/60">
                {s.l}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
