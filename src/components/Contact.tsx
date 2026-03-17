import { Phone, Mail, MapPin } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const contactMethods = [
  {
    icon: Phone,
    label: "+91 XXXXX XXXXX",
    href: "tel:+91XXXXXXXXXX",
  },
  {
    icon: Mail,
    label: "doctor@example.com",
    href: "mailto:doctor@example.com",
  },
  {
    icon: MapPin,
    label: "Pune, Maharashtra",
    href: undefined,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-cream-dark px-5 md:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-serif text-2xl md:text-4xl font-bold text-navy mb-4">
          Take the First Step
        </h2>
        <p className="text-navy-light/80 max-w-xl mx-auto mb-10 leading-relaxed">
          Reaching out is an act of courage. Whether you&apos;re ready for a
          session or just have a question, I&apos;m here.
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 mb-10">
          {contactMethods.map((method) => {
            const Icon = method.icon;
            const content = (
              <span className="flex items-center gap-3">
                <Icon className="w-5 h-5 text-sage flex-shrink-0" strokeWidth={1.5} />
                <span className="text-navy">{method.label}</span>
              </span>
            );
            return method.href ? (
              <a
                key={method.label}
                href={method.href}
                className="min-h-12 flex items-center hover:text-sage transition-colors"
              >
                {content}
              </a>
            ) : (
              <div key={method.label} className="min-h-12 flex items-center">
                {content}
              </div>
            );
          })}
        </div>
        <a
          href={getWhatsAppUrl("booking")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center w-full md:w-auto min-h-12 bg-sage text-white font-sans font-medium px-10 py-4 rounded-full text-lg hover:bg-sage-dark transition-colors"
        >
          Book on WhatsApp
        </a>
      </div>
    </section>
  );
}
