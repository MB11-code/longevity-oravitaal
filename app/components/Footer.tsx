import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-navy text-white/70">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white font-bold text-lg mb-3">Oravitaal</h3>
          <p className="text-sm leading-relaxed">
            Longevity begint in uw mond. Preventieve mondzorg voor een langer, gezonder leven.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Navigatie</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-mint transition">Home</Link></li>
            <li><Link href="/over-ons" className="hover:text-mint transition">Over Ons</Link></li>
            <li><Link href="#contact" className="hover:text-mint transition">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>info@oravitaal.nl</li>
            <li>+31 (0)20 123 4567</li>
            <li>Amsterdam, Nederland</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 text-center py-4 text-xs text-white/40">
        © 2026 Oravitaal. Alle rechten voorbehouden.
      </div>
    </footer>
  );
}
