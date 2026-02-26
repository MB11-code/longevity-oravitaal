import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Over Ons — Oravitaal",
  description: "Leer meer over Oravitaal: ons verhaal, ons team en onze visie op longevity via de mond.",
};

export default function OverOns() {
  return (
    <>
      {/* Verhaal */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <span className="inline-block bg-denim/10 text-denim text-xs font-semibold tracking-wider uppercase px-3 py-1 rounded-full mb-6">
            Ons Verhaal
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-navy leading-tight mb-6">
            Wij geloven dat de mond de spiegel is van uw gezondheid
          </h1>
          <div className="prose prose-lg text-navy/70 space-y-4">
            <p>
              Oravitaal is geboren uit een simpele observatie: tandartsen zien hun patiënten vaker dan 
              huisartsen, maar kijken zelden verder dan het gebit. Wij doen dat wél.
            </p>
            <p>
              Door tandheelkunde te combineren met de nieuwste inzichten uit longevity-wetenschap, 
              detecteren wij gezondheidsrisico&apos;s jaren eerder dan traditionele zorg. Van slaapapneu 
              tot cardiovasculaire risicofactoren — uw mond vertelt het hele verhaal.
            </p>
            <p>
              Onze aanpak is preventief, datagedreven en persoonlijk. Geen standaard controle, 
              maar een volledig gezondheidsbeeld dat begint bij uw mond.
            </p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-light">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Ons Team</h2>
            <p className="text-navy/60 max-w-xl mx-auto">
              Specialisten die verder kijken dan het gebit.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                name: "Dr. Anna de Vries",
                role: "Orthodontist & Longevity Specialist",
                bio: "Met 15 jaar ervaring in de orthodontie ontdekte Anna de connectie tussen mondgezondheid en systemische gezondheid. Zij leidt het Oravitaal-concept.",
              },
              {
                name: "Dr. Mark Janssen",
                role: "Kaakchirurg & Slaapexpert",
                bio: "Mark combineerde zijn expertise in kaakchirurgie met slaapgeneeskunde en ontwikkelde onze slaapapneu-screeningsprotocollen.",
              },
            ].map((m) => (
              <div key={m.name} className="bg-white rounded-2xl p-8 shadow-sm">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-denim to-mint mb-5" />
                <h3 className="font-bold text-navy text-lg">{m.name}</h3>
                <p className="text-denim text-sm font-medium mb-3">{m.role}</p>
                <p className="text-navy/60 text-sm leading-relaxed">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visie */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-6">Onze Visie</h2>
          <div className="space-y-6">
            {[
              {
                title: "Preventie boven behandeling",
                desc: "Wij geloven dat de beste zorg begint voordat er klachten zijn. Door vroegtijdige signalen in de mond te herkennen, voorkomen we grotere problemen.",
              },
              {
                title: "De mond als diagnostisch venster",
                desc: "Parodontitis, bruxisme en ademhalingspatronen vertellen ons meer over uw algehele gezondheid dan u zou verwachten.",
              },
              {
                title: "Data-gedreven, mens-gericht",
                desc: "Wij combineren moderne diagnostiek met persoonlijke aandacht. Technologie als middel, niet als doel.",
              },
            ].map((v) => (
              <div key={v.title} className="flex gap-4 items-start">
                <div className="w-2 h-2 rounded-full bg-mint mt-2.5 shrink-0" />
                <div>
                  <h3 className="font-bold text-navy mb-1">{v.title}</h3>
                  <p className="text-navy/60 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-denim">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Benieuwd wat wij voor u kunnen betekenen?
          </h2>
          <p className="text-white/70 mb-8 text-lg">
            Neem contact op of plan direct uw eerste Longevity Check.
          </p>
          <Link href="/#contact" className="inline-block bg-amber hover:bg-amber-dark text-white px-10 py-4 rounded-full font-semibold text-lg transition shadow-lg shadow-amber/25">
            Plan een Longevity Check
          </Link>
        </div>
      </section>
    </>
  );
}
