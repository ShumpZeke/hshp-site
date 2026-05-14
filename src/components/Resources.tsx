"use client";
import { motion } from "framer-motion";
import { ExternalLink, GraduationCap, Book, Users, Heart, Calendar, FileText } from "lucide-react";

const resources = [
  {
    icon: <Calendar />,
    title: "School Calendar",
    desc: "Important dates, holidays, and events.",
    href: "https://drive.google.com/file/d/1RAoHFuug_ImsJnmKurCS_OKe_miEN2DG/view",
  },
  {
    icon: <Book />,
    title: "PowerSchool Portal",
    desc: "Student grades, attendance, and progress.",
    href: "https://limestonecharters.powerschool.com/public/",
  },
  {
    icon: <GraduationCap />,
    title: "Early College Program",
    desc: "Earn an associate's degree while in high school.",
    href: "https://www.hshpsc.org/resources",
  },
  {
    icon: <FileText />,
    title: "Student Handbook",
    desc: "Policies, expectations, and procedures.",
    href: "https://docs.google.com/document/d/1Rs_k7yNDTY9qZ6VrGLXUg3eO68sim3ic/edit",
  },
  {
    icon: <Heart />,
    title: "Food & Nutrition",
    desc: "Lunch menus and wellness policy.",
    href: "https://www.hshpsc.org/resources/food-nutrition",
  },
  {
    icon: <Users />,
    title: "Parent / Guardian Hub",
    desc: "E-Funds, Title I, and family resources.",
    href: "https://payments.efundsforschools.com/v3/districts/56884/",
  },
];

export default function Resources() {
  return (
    <section id="resources" className="relative bg-cream py-32 md:py-48 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-20">
          <div className="max-w-xl">
            <div className="text-xs uppercase tracking-[0.3em] text-gold mb-6">/ Resources</div>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95] text-navy">
              Everything <span className="italic">in one place.</span>
            </h2>
          </div>
          <p className="max-w-sm text-ink/60">
            Quick access to portals, policies, and parent resources.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((r, i) => (
            <motion.a
              key={r.title}
              href={r.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative p-8 rounded-2xl bg-white border border-navy/10 hover:border-gold transition-colors overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gold/0 to-gold/0 group-hover:from-gold/5 group-hover:to-mint/5 transition-all" />
              <div className="relative">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-navy/5 text-navy flex items-center justify-center group-hover:bg-navy group-hover:text-gold transition-colors">
                    {r.icon}
                  </div>
                  <ExternalLink className="w-4 h-4 text-ink/30 group-hover:text-gold group-hover:rotate-45 transition-all" />
                </div>
                <h3 className="font-display text-2xl text-navy mb-2">{r.title}</h3>
                <p className="text-sm text-ink/60 leading-relaxed">{r.desc}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
