import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Impressum | Maskenball im Palais",
};

export default function ImpressumPage() {
  return (
    <>
      <Header />
      <main className="flex-1 pt-32 pb-24 px-6 lg:px-12 bg-black min-h-screen text-ivory/80 font-light text-sm md:text-base leading-relaxed">
        <div className="container mx-auto max-w-3xl">
          <h1 className="font-serif text-4xl md:text-5xl text-ivory tracking-widest uppercase mb-12">Impressum</h1>
          
          <div className="space-y-12">
            <section>
              <h2 className="font-serif text-2xl tracking-[0.1em] text-ivory uppercase mb-4">Angaben gemäß § 5 DDG</h2>
              <p>
                HS Event GmbH<br />
                Schützenplatz 14<br />
                01067 Dresden<br />
                Deutschland
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl tracking-[0.1em] text-ivory uppercase mb-4">Vertreten durch</h2>
              <p>Florian Herbst und Robert Schulze</p>
            </section>

            <section>
              <h2 className="font-serif text-2xl tracking-[0.1em] text-ivory uppercase mb-4">Kontakt</h2>
              <p>
                E-Mail: <a href="mailto:florian@purevision-events.de" className="hover:text-gold transition-colors">florian@purevision-events.de</a><br />
                Telefon: <a href="tel:+4915116522251" className="hover:text-gold transition-colors">+49 (0) 15116522251</a>
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl tracking-[0.1em] text-ivory uppercase mb-4">Registereintrag</h2>
              <p>
                Registergericht: Amtsgericht Dresden<br />
                Registernummer: HRB 44572
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl tracking-[0.1em] text-ivory uppercase mb-4">Haftung für Inhalte</h2>
              <p className="mb-4">
                Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
              </p>
              <p>
                Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen entfernen wir diese Inhalte umgehend.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl tracking-[0.1em] text-ivory uppercase mb-4">Haftung für Links</h2>
              <p className="mb-4">
                Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft; rechtswidrige Inhalte waren nicht erkennbar.
              </p>
              <p>
                Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen entfernen wir derartige Links umgehend.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl tracking-[0.1em] text-ivory uppercase mb-4">Urheberrecht</h2>
              <p className="mb-4">
                Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung des jeweiligen Autors beziehungsweise Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet.
              </p>
              <p>
                Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Sollten Sie auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen entfernen wir solche Inhalte umgehend.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
