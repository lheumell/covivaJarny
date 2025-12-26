import Container from "../components/layout/Container";
import Hero from "../components/sections/Hero";
import Services from "../components/sections/Services";
import Reassurance from "../components/sections/Reassurance";

export default function Home() {
  return (
    <div className="min-h-screen bg-[color:var(--bg-soft)] text-[color:var(--brand-dark)] font-sans overflow-x-hidden">
      {/* <header className="border-b border-black/5 bg-transparent">
        <Container className="flex items-center justify-center py-6">
            
         
        </Container>
      </header> */}

      <main className="bg-gradient-to-br from-[#fff7e8] via-white to-[#fef1dd]">
        <Hero />
        <Services />
        <Reassurance />

       

        <section id="contact" className="py-16 bg-transparent relative overflow-hidden bg-gradient-to-br from-[#fff7e8] via-white to-[#fef1dd] py-16 md:py-20">
          <Container>
            <div className="rounded-2xl border border-black/5 bg-white px-6 py-8 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)] sm:px-8 max-w-3xl mx-auto">
              <div className="space-y-2">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-orange)]">
                  Nous contacter
                </p>
                <h3 className="text-2xl font-bold text-[color:var(--brand-dark)]">Un simple échange pour comprendre votre besoin</h3>
                <p className="text-sm text-[color:var(--muted)]">Sans engagement : on vous rappelle et on voit ensemble ce qui est le mieux pour vous.</p>
              </div>

              <form
                className="mt-6 space-y-4"
                action="https://formspree.io/f/mzzbblnn"
                method="POST"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1.1fr_1fr]">
                  <input
                    name="nom"
                    required
                    className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-[color:var(--brand-dark)] shadow-inner shadow-black/5 focus:border-[color:var(--brand-green)] focus:outline-none"
                    placeholder="Nom"
                  />
                  <input
                    name="telephone"
                    required
                    className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-[color:var(--brand-dark)] shadow-inner shadow-black/5 focus:border-[color:var(--brand-green)] focus:outline-none"
                    placeholder="Téléphone"
                    inputMode="tel"
                    pattern="\\+?[0-9\\s\\.\\-]{6,}"
                  />
                </div>

                <textarea
                  name="message"
                  rows={3}
                  className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-[color:var(--brand-dark)] shadow-inner shadow-black/5 focus:border-[color:var(--brand-green)] focus:outline-none"
                  placeholder="Message (optionnel)"
                />

                <input type="hidden" name="_subject" value="Demande de rappel - Site Coviva Jarny" />

                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full bg-[color:var(--brand-green)] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-black/20 transition hover:-translate-y-0.5 hover:bg-[#0f5f4e]"
                >
                  Être rappelé
                </button>
              </form>
            </div>
          </Container>
        </section>
      </main>

      <footer className="border-t border-black/5 py-8">
        <Container className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-[color:var(--muted)]">© {new Date().getFullYear()} Jarny — Local & Humain</div>
          <div className="text-sm text-[color:var(--muted)]">Made with <span style={{ color: "var(--brand-orange)" }}>♥</span> in Jarny</div>
        </Container>
      </footer>
    </div>
  );
}
