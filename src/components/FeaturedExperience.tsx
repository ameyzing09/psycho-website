export default function FeaturedExperience() {
  return (
    <section className="py-12 md:py-16 px-5 md:px-8">
      <div className="max-w-4xl mx-auto bg-sage-light rounded-2xl px-8 py-10 md:px-12 md:py-14 text-center">
        <p className="font-serif text-xl md:text-2xl text-navy leading-relaxed">
          &ldquo;Clinical experience trusted by Pune&apos;s frontline — from
          Railway personnel to corporate leaders.&rdquo;
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-navy/60 text-sm font-medium uppercase tracking-wider">
          <span>RCI Registered</span>
          <span aria-hidden="true" className="hidden md:inline">·</span>
          <span>10+ Years Experience</span>
          <span aria-hidden="true" className="hidden md:inline">·</span>
          <span>Pune, Maharashtra</span>
        </div>
      </div>
    </section>
  );
}
