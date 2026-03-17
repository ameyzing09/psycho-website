export default function Footer() {
  return (
    <footer className="bg-navy text-white/80 px-5 md:px-8">
      <div className="max-w-6xl mx-auto py-12 text-center">
        <p className="font-serif text-lg font-semibold text-white mb-2">
          Dr. [Name]
        </p>
        <p className="text-sm text-white/60 mb-1">
          Clinical Psychologist &middot; Pune, Maharashtra
        </p>
        <p className="text-sm text-white/40 mt-4">
          &copy; {new Date().getFullYear()} Dr. [Name]. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
