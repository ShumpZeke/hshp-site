"use client";
import { motion } from "framer-motion";
import { Utensils } from "lucide-react";

const days = [
  {
    d: "MON",
    b: ["Sausage Biscuit or Cereal", "Sliced Cheese", "Juice/Fresh Fruit", "Choice of Milk"],
    l: ["Nacho Beef Salad", "Cheese, Lettuce, Tomatoes", "Pickles, Onions", "Black Beans", "Fresh Fruit", "Choice of Milk"],
  },
  {
    d: "TUE",
    b: ["Waffle w/ Syrup or Cereal", "Sausage", "Juice/Fresh Fruit", "Choice of Milk"],
    l: ["Cheeseburger or Hamburger", "Potato Wedges w/ Ketchup", "Pickles, Lettuce, Tomatoes", "Red Onions", "Corn", "Fresh Fruit", "Choice of Milk"],
  },
  {
    d: "WED",
    b: ["Blueberry Muffins or Cereal", "Juice/Fresh Fruit", "Choice of Milk"],
    l: ["Cheese or Pepperoni Pizza", "Toss Salad w/ Kale & Ranch", "Potato Wedges", "Fresh Fruit", "Choice of Milk"],
  },
  { d: "THU", b: [], l: [], special: "Manager's Choice" },
  { d: "FRI", b: [], l: [], special: "Manager's Choice" },
];

export default function LunchMenu() {
  return (
    <section id="menu" className="relative bg-cream py-32 md:py-48 overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-mint blur-[140px] rounded-full" />
      </div>
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div className="max-w-xl">
            <div className="text-xs uppercase tracking-[0.3em] text-gold mb-6">/ Warrior Café</div>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95] text-navy">
              This week on the <span className="italic">menu.</span>
            </h2>
          </div>
          <div className="flex items-center gap-3 text-ink/60">
            <Utensils className="w-5 h-5 text-gold" />
            <div>
              <div className="text-xs uppercase tracking-widest text-ink/40">Week of</div>
              <div className="font-display text-2xl text-navy">May 18–22, 2026</div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-5 gap-px bg-navy/10 border border-navy/10 rounded-3xl overflow-hidden">
          {days.map((day, i) => (
            <motion.div
              key={day.d}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              data-cursor="hover"
              className="bg-white p-6 hover:bg-navy hover:text-cream transition-colors group min-h-[280px]"
            >
              <div className="font-display text-3xl text-gold mb-4">{day.d}</div>
              {day.special ? (
                <div className="mt-auto">
                  <div className="text-xs uppercase tracking-widest text-ink/40 group-hover:text-gold mb-2">Lunch</div>
                  <div className="font-display text-xl text-navy group-hover:text-cream">{day.special}</div>
                </div>
              ) : (
                <>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-ink/40 group-hover:text-gold mb-2">Breakfast</div>
                    <ul className="text-xs text-ink/70 group-hover:text-cream/80 space-y-1 mb-4">
                      {day.b.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-ink/40 group-hover:text-gold mb-2">Lunch</div>
                    <ul className="text-xs text-ink/70 group-hover:text-cream/80 space-y-1">
                      {day.l.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </motion.div>
          ))}
        </div>

        <p className="mt-6 text-xs text-ink/50 text-center">
          Menu items subject to change based on availability · Cafeteria Manager: Jacqueline Williams · jacqueline.williams@hshpsc.org
        </p>
      </div>
    </section>
  );
}
