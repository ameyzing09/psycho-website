import { getWhatsAppUrl } from "@/lib/whatsapp";

export default function Hero() {
  return (
    <section className="min-h-[calc(100svh-4rem)] flex flex-col items-center justify-start pt-32 md:justify-center md:pt-20 bg-cream pb-12 px-5 md:px-8">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-navy leading-tight">
          From Pune&apos;s Frontlines to Your Private Sessions.
        </h1>
        <p className="text-lg md:text-xl text-navy-light mt-4 md:mt-6 max-w-xl mx-auto leading-relaxed">
          Real-world resilience for professionals.
        </p>
        <a
          href={getWhatsAppUrl("booking")}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 md:mt-8 inline-flex items-center justify-center w-full md:w-auto min-h-12 bg-sage text-white font-sans font-medium px-8 py-4 rounded-full text-lg hover:bg-sage-dark transition-colors"
        >
          Book Your Consultation
        </a>
      </div>
    </section>
  );
}
