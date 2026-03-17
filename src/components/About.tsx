import { User, Check } from "lucide-react";

const credentials = [
  "M.Phil in Clinical Psychology",
  "RCI Licensed Practitioner",
  "10+ Years of Clinical Experience",
  "Specialized in Workplace Resilience",
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white px-5 md:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="order-first rounded-3xl overflow-hidden bg-sage-light aspect-[3/4] flex items-center justify-center">
          <User className="w-24 h-24 text-sage/40" strokeWidth={1} />
        </div>
        <div>
          <h2 className="font-serif text-2xl md:text-4xl font-bold text-navy mb-6">
            About Dr. [Name]
          </h2>
          <p className="text-navy-light/80 leading-relaxed mb-4">
            With over a decade of clinical experience, I have worked with
            individuals across diverse settings — from Pune&apos;s Railway
            Division to private corporate consultations. My approach combines
            evidence-based therapeutic methods with a deep understanding of
            real-world pressures.
          </p>
          <p className="text-navy-light/80 leading-relaxed mb-6">
            I believe therapy should be a space of genuine understanding, not
            judgement. Every person who walks through my door carries a unique
            story, and my role is to help you find the resilience that already
            exists within you.
          </p>
          <ul className="space-y-3">
            {credentials.map((cred) => (
              <li key={cred} className="flex items-center gap-3">
                <Check className="w-5 h-5 text-sage flex-shrink-0" strokeWidth={2} />
                <span className="text-navy/90">{cred}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
