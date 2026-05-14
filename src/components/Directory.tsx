"use client";
import { motion } from "framer-motion";
import { Search, Mail } from "lucide-react";
import { useMemo, useState } from "react";

type Person = { n: string; r: string; e: string; cat: string };

const people: Person[] = [
  { n: "Derwin Farr", r: "Executive Director / Principal", e: "Derwin.Farr@hshpsc.org", cat: "Leadership" },
  { n: "Shanna White", r: "Administrator — Curriculum & Instruction", e: "Shanna.White@hshpsc.org", cat: "Leadership" },
  { n: "Heath Owen", r: "Administrator — SPED / Federal Programs", e: "Heath.Owen@hshpsc.org", cat: "Leadership" },
  { n: "Rahn Scott", r: "Early College Coordinator", e: "Rahn.Scott@hshpsc.org", cat: "Leadership" },
  { n: "Vernell Capers", r: "College & Career Readiness", e: "Vernell.Capers@hshpsc.org", cat: "Leadership" },
  { n: "Angelia Fersner", r: "Professional School Counselor", e: "Angelia.Fersner@hshpsc.org", cat: "Counseling" },
  { n: "Kimberly Haigler", r: "Professional School Counselor", e: "kimberly.haigler@hshpsc.org", cat: "Counseling" },
  { n: "Valerie Darby", r: "School Nurse", e: "Valerie.Darby@hshpsc.org", cat: "Counseling" },
  { n: "Courtney Proctor", r: "Attendance Clerk / Receptionist", e: "Courtney.Proctor@hshpsc.org", cat: "Operations" },
  { n: "Zebulun Dinkins", r: "Director of Information Technology", e: "Zebulun.Dinkins@hshpsc.org", cat: "Operations" },
  { n: "Sharon Capers", r: "Administrative Assistant", e: "Sharon.Capers@hshpsc.org", cat: "Operations" },
  { n: "Vanester Ravenell", r: "Bookkeeper", e: "Vanester.Ravenell@hshpsc.org", cat: "Operations" },
  { n: "Jacqueline Williams", r: "Cafeteria Manager", e: "jacqueline.williams@hshpsc.org", cat: "Operations" },
  { n: "Marvin Jackson", r: "Environmental Service Supervisor", e: "", cat: "Operations" },
  { n: "Alphonso Fogle", r: "Environmental Service", e: "", cat: "Operations" },
  { n: "Lovanta Burke", r: "Environmental Services", e: "", cat: "Operations" },
  { n: "Sharlene Foster", r: "Teacher", e: "sharlene.foster@hshpsc.org", cat: "Teachers" },
  { n: "Erick Kouamegni", r: "Teacher", e: "erick.kouamegni@hshpsc.org", cat: "Teachers" },
  { n: "Nayantara Ojha", r: "Teacher", e: "nayantara.ojha@hshpsc.org", cat: "Teachers" },
  { n: "Dhaya Poulose", r: "Teacher", e: "dhaya.poulose@hshpsc.org", cat: "Teachers" },
  { n: "Danielle Berry", r: "Teacher", e: "danielle.berry@hshpsc.org", cat: "Teachers" },
  { n: "Nicole Haigler", r: "Teacher", e: "nicole.haigler@hshpsc.org", cat: "Teachers" },
  { n: "Latoya Miller", r: "Teacher", e: "latoya.miller@hshpsc.org", cat: "Teachers" },
  { n: "Kayla Jamison", r: "Teacher", e: "Kayla.Jamison@hshpsc.org", cat: "Teachers" },
  { n: "Barbara Kirkland", r: "Teacher", e: "Barbara.Kirkland@hshpsc.org", cat: "Teachers" },
  { n: "Faith Beryl", r: "Teacher", e: "faith.beryl@hshpsc.org", cat: "Teachers" },
  { n: "Luevera Caesar", r: "Teacher — HSHP Motorsports", e: "luevera.caesar@hshpsc.org", cat: "Teachers" },
  { n: "Del-Gratia Jones", r: "Teacher", e: "del-gratia.jones@hshpsc.org", cat: "Teachers" },
  { n: "Ta-Tanisha Palmer", r: "Teacher", e: "ta-tanisha.palmer@hshpsc.org", cat: "Teachers" },
  { n: "Glenn Prince", r: "Teacher", e: "glenn.prince@hshpsc.org", cat: "Teachers" },
  { n: "Robin Wright", r: "Teacher", e: "robin.wright@hshpsc.org", cat: "Teachers" },
  { n: "Rhonda Hook", r: "Teacher", e: "rhonda.hook@hshpsc.org", cat: "Teachers" },
  { n: "Shanya Fogle", r: "Teacher", e: "shanya.fogle@hshpsc.org", cat: "Teachers" },
  { n: "Chaka McGee", r: "Teacher", e: "Chaka.McGee@hshpsc.org", cat: "Teachers" },
  { n: "David Williams", r: "Teacher", e: "David.Williams@hshpsc.org", cat: "Teachers" },
  { n: "Dexter Jennings", r: "Teacher", e: "Dexter.Jennings@hshpsc.org", cat: "Teachers" },
  { n: "Jesus Portillo", r: "Teacher — Spanish", e: "jesus.portillo@hshpsc.org", cat: "Teachers" },
  { n: "Kayla Owens", r: "Interventionist", e: "Kayla.Owens@hshpsc.org", cat: "Teachers" },
  { n: "Tabitha Johnson", r: "Teacher", e: "Tabitha.Johnson@hshpsc.org", cat: "Teachers" },
  { n: "Shonita Montford", r: "Teacher", e: "Shonita.Montford@hshpsc.org", cat: "Teachers" },
];

const categories = ["All", "Leadership", "Counseling", "Teachers", "Operations"];

export default function Directory() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");

  const filtered = useMemo(() => {
    return people.filter((p) => {
      if (cat !== "All" && p.cat !== cat) return false;
      if (q && !`${p.n} ${p.r}`.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [q, cat]);

  return (
    <section id="directory" className="relative bg-cream py-32 md:py-48 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
          <div className="max-w-xl">
            <div className="text-xs uppercase tracking-[0.3em] text-gold mb-6">/ Directory</div>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95] text-navy">
              The whole <span className="italic">team.</span>
            </h2>
          </div>
          <div className="text-sm text-ink/60">
            {filtered.length} of {people.length} staff
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-10">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/40" />
            <input
              type="text"
              placeholder="Search by name or role…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-full bg-white border border-navy/10 focus:border-gold focus:outline-none text-navy"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                data-cursor="hover"
                className={`px-5 py-2 rounded-full text-sm uppercase tracking-widest transition-colors ${
                  cat === c
                    ? "bg-navy text-cream"
                    : "bg-white text-ink/60 border border-navy/10 hover:border-navy"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-navy/10 border border-navy/10 rounded-2xl overflow-hidden">
          {filtered.map((p, i) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: Math.min(i, 10) * 0.02 }}
              className="bg-cream p-6 hover:bg-white transition-colors"
            >
              <div className="text-[10px] uppercase tracking-widest text-gold mb-2">{p.cat}</div>
              <div className="font-display text-lg text-navy">{p.n}</div>
              <div className="text-xs text-ink/60 mt-1 mb-3">{p.r}</div>
              {p.e && (
                <a
                  href={`mailto:${p.e}`}
                  data-cursor="hover"
                  className="inline-flex items-center gap-2 text-xs text-ink/50 hover:text-gold transition-colors break-all"
                >
                  <Mail className="w-3 h-3 shrink-0" /> {p.e}
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
