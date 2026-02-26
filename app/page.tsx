import Link from "next/link";

const diensten = [
  {
    icon: "🫁",
    title: "Slaapapneu Screening",
    desc: "Vroegtijdige detectie van slaapgerelateerde ademhalingsstoornissen via geavanceerde orale diagnostiek.",
  },
  {
    icon: "🦷",
    title: "Bruxisme Behandeling",
    desc: "Effectieve aanpak van tandenknarsen om uw gebit, kaak en slaapkwaliteit te beschermen.",
  },
  {
    icon: "✨",
    title: "Kaakcorrectie",
    desc: "Functionele en esthetische kaakbehandelingen voor betere ademhaling, houding en welzijn.",
  },
];

const stats = [
  { value: "10-15%", label: "van de bevolking heeft onopgemerkte slaapapneu" },
  { value: "2×", label: "hoger risico op hartziekte bij parodontitis" },
  { value: "70%", label: "van de hoofdpijnklachten is gerelateerd aan de kaak" },
  { value: "8 jaar", label: "eerder gezondheidsrisico's detecteren via de mond" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-denim via-denim-dark to-navy">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-96 h-96 rounded-full bg-mint blur-3xl" />
          <div className="absolute bottom-10 left-10 w-72 h-72 rounded-full bg-amber blur-3xl" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 py-24 md:py-36">
          <div className="max-w-2xl">
            <span className="inline-block bg-white/10 text-mint text-xs font-semibold tracking-wider uppercase px-3 py-1 rounded-full mb-6">
              Preventieve Longevity Zorg
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
              Uw mond vertelt meer dan u denkt
            </h1>
            <p className="text-lg md:text-xl text-white/70 leading-relaxed mb-8">
              Ontdek hoe preventieve mondzorg de sleutel is tot een langer, gezonder leven. 
              Wij combineren tandheelkunde met longevity-wetenschap.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="#contact" className="bg-amber hover:bg-amber-dark text-white px-8 py-3.5 rounded-full font-semibold text-center transition shadow-lg shadow-amber/25">
                Plan een Longevity Check
              </Link>
              <Link href="/over-ons" className="border border-white/25 hover:border-white/50 text-white px-8 py-3.5 rounded-full font-semibold text-center transition">
                Meer over Oravitaal
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Diensten */}
      <section className="py-20 bg-light">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Onze specialisaties</h2>
            <p className="text-navy/60 max-w-xl mx-auto">
              Waar traditionele tandheelkunde stopt, begint Oravitaal. Wij kijken verder.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {diensten.map((d) => (
              <div key={d.title} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition group">
                <div className="text-4xl mb-4">{d.icon}</div>
                <h3 className="text-xl font-bold text-navy mb-2 group-hover:text-denim transition">{d.title}</h3>
                <p className="text-navy/60 text-sm leading-relaxed">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistieken */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">De cijfers spreken</h2>
            <p className="text-navy/60 max-w-xl mx-auto">
              Uw mondgezondheid is een voorspeller van uw algehele gezondheid.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="text-center p-6 rounded-2xl bg-light">
                <div className="text-3xl md:text-4xl font-bold text-denim mb-2">{s.value}</div>
                <p className="text-sm text-navy/60 leading-snug">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team intro */}
      <section className="py-20 bg-light">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Ons team</h2>
            <p className="text-navy/60 max-w-xl mx-auto">
              Een multidisciplinair team dat tandheelkunde en longevity combineert.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            {[
              { name: "Dr. Anna de Vries", role: "Orthodontist & Longevity Specialist" },
              { name: "Dr. Mark Janssen", role: "Kaakchirurg & Slaapexpert" },
            ].map((m) => (
              <div key={m.name} className="bg-white rounded-2xl p-8 text-center shadow-sm">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-denim to-mint mx-auto mb-4" />
                <h3 className="font-bold text-navy text-lg">{m.name}</h3>
                <p className="text-navy/60 text-sm mt-1">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="py-20 bg-denim">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Klaar om uw gezondheid vooruit te helpen?
          </h2>
          <p className="text-white/70 mb-8 text-lg">
            Plan uw eerste Longevity Check en ontdek wat uw mond u te vertellen heeft.
          </p>
          <Link href="#contact" className="inline-block bg-amber hover:bg-amber-dark text-white px-10 py-4 rounded-full font-semibold text-lg transition shadow-lg shadow-amber/25">
            Plan een Longevity Check
          </Link>
        </div>
      </section>
    </>
  );
}
