import { Brain, Users, Shield } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const services = [
  {
    icon: Brain,
    title: "Individual Therapy",
    description:
      "Personalized sessions addressing anxiety, depression, and stress management. A safe space to explore your thoughts and build coping strategies that work in the real world.",
    whatsappContext: "individual",
  },
  {
    icon: Users,
    title: "Couple & Family Counseling",
    description:
      "Strengthen relationship dynamics, improve communication, and navigate life transitions together with professional guidance rooted in empathy.",
    whatsappContext: "couples",
  },
  {
    icon: Shield,
    title: "Professional Resilience",
    description:
      "Targeted support for workplace stress, burnout, and executive performance. Build mental toughness that translates to measurable career growth.",
    whatsappContext: "resilience",
  },
];

export default function ServicesGrid() {
  return (
    <section id="services" className="py-20 md:py-28 bg-cream px-5 md:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-serif text-2xl md:text-4xl font-bold text-navy text-center">
          How I Can Help
        </h2>
        <p className="text-navy-light/80 text-center mt-3 max-w-xl mx-auto">
          Evidence-based approaches tailored to your unique needs.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <Icon className="w-10 h-10 text-sage mb-4" strokeWidth={1.5} />
                <h3 className="font-serif text-xl font-semibold text-navy mb-3">
                  {service.title}
                </h3>
                <p className="text-navy-light/80 leading-relaxed mb-6">
                  {service.description}
                </p>
                <a
                  href={getWhatsAppUrl(service.whatsappContext)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-12 text-sage font-medium hover:text-sage-dark transition-colors"
                >
                  Inquire on WhatsApp &rarr;
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
