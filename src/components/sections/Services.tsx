import Link from "next/link";
import Container from "../layout/Container";

type Service = {
  title: string;
  benefit: string;
  href: string;
  icon?: string;
};

const services: Service[] = [
  {
    title: "Aide a domicile",
    benefit: "Présence fiable pour les repas, le lever et chaque geste qui rassure.",
    href: "/services/aide-quotidienne",
    icon: "🧡",
  },
  {
    title: "Aide menagère",
    benefit: "Un intérieur propre et ordonné, sans stress ni contrainte pour vous.",
    href: "/services/menage",
    icon: "👟",
  },
  {
    title: "Livraison de repas",
    benefit: "Repas équilibrés, adaptés et livrés directement à domicile.",
    href: "/services/livraison-repas",
    icon: "🍽️",
  },
  {
    title: "Accompagnement vehiculé",
    benefit: "Transports sûrs et confortables pour rendez-vous médicaux et sorties.",
    href: "/services/accompagnement-vehicule",
    icon: "🚗",
  }, {
    title: "Teleassistance",
    benefit: "Assistance à distance pour une sécurité et une tranquillité d'esprit accrues.",
    href: "/services/teleassistance",
    icon: "📞",
  },

];

const Services = () => {
  return (
    <section
      id="services"
      className="relative overflow-hidden  py-16 md:py-20"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-10 top-8 h-40 w-40 rounded-full bg-[color:var(--brand-orange)]/15 blur-3xl" />
        <div className="absolute right-0 -bottom-16 h-48 w-48 rounded-full bg-[color:var(--brand-green)]/10 blur-3xl" />
        <div className="absolute inset-y-12 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#f7a417]/30 to-transparent" />
      </div>

      <Container className="relative space-y-10">
        <div className="max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-orange)] shadow-sm shadow-[rgba(0,0,0,0.04)]">
            Nos services
            <span className="h-2 w-2 rounded-full bg-[color:var(--brand-green)] animate-pulse" />
          </span>
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-[color:var(--brand-dark)]">
              Un accompagnement adapté à chaque situation
            </h2>
            <p className="text-base text-[color:var(--muted)]">
              Une présence chaleureuse, des gestes attentionnés, et la certitude que quelqu&apos;un de confiance veille sur vos proches.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-[color:var(--brand-dark)]">
            <span className="inline-flex items-center gap-2 rounded-full bg-[color:var(--brand-orange)]/15 px-3 py-2 font-semibold">
              Délai moyen d’intervention : 24h
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-[color:var(--brand-green)]/10 px-3 py-2 font-semibold">
              Coordinateur dédié
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {services.map((service, index) => (
            <Link
              key={service.title}
              href={service.href}
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border-2 border-[rgba(255,164,23,0.3)] bg-gradient-to-br from-orange-50/80 via-white to-yellow-50/80 p-8 shadow-[0_8px_30px_rgba(247,164,23,0.12)] backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(247,164,23,0.25)] hover:border-[rgba(255,164,23,0.5)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--brand-orange)]"
              style={{
                animationDelay: `${index * 150}ms`,
              }}
            >
              {/* Fond chaleureux avec overlay animé */}
              <div
                className="absolute inset-0 bg-gradient-to-br from-[color:var(--brand-yellow)]/20 via-orange-100/30 to-[color:var(--brand-orange)]/25 opacity-0 transition-all duration-700 group-hover:opacity-100"
                aria-hidden
              />
              
              {/* Bulles décoratives animées */}
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-[color:var(--brand-orange)]/20 to-[color:var(--brand-yellow)]/20 blur-2xl transition-all duration-700 group-hover:scale-150 group-hover:rotate-45" aria-hidden />
              <div className="absolute -left-6 -bottom-6 h-28 w-28 rounded-full bg-gradient-to-tr from-[color:var(--brand-yellow)]/15 to-orange-200/20 blur-xl transition-all duration-700 group-hover:scale-125" aria-hidden />

              <div className="relative flex items-start gap-5">
                {/* Icône agrandie avec animation atypique */}
                <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[color:var(--brand-orange)]/20 to-[color:var(--brand-yellow)]/15 shadow-lg shadow-orange-200/50 ring-2 ring-white/60 transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-orange-300/40">
                  <span className="text-5xl transition-all duration-500 group-hover:scale-125 group-hover:rotate-12">{service.icon ?? "•"}</span>
                  {/* Pulse chaleureux */}
                  <div className="absolute inset-0 rounded-2xl bg-[color:var(--brand-orange)]/20 opacity-0 transition-opacity duration-500 group-hover:animate-ping group-hover:opacity-30" aria-hidden />
                </div>
                
                <div className="space-y-3 flex-1">
                  <h3 className="text-xl font-bold text-[color:var(--brand-dark)] transition-colors duration-300 group-hover:text-[color:var(--brand-orange)]">{service.title}</h3>
                  <p className="text-[15px] text-gray-700 leading-relaxed">{service.benefit}</p>
                  <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-100 to-yellow-50 px-4 py-1.5 text-xs font-semibold text-[color:var(--brand-orange)] shadow-sm ring-1 ring-orange-200/50">
                    <span className="h-2 w-2 rounded-full bg-[color:var(--brand-orange)] animate-pulse" />
                    Proximité humaine
                  </div>
                </div>
              </div>

              <div className="relative mt-8 inline-flex items-center gap-2 text-[15px] font-bold text-[color:var(--brand-orange)] transition-all duration-300 group-hover:gap-3">
                <span>Découvrir</span>
                <svg
                  className="h-5 w-5 transition-all duration-500 group-hover:translate-x-1 group-hover:scale-110"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M5.25 11.25 10 6.5M10 6.5H6.5M10 6.5V10"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Services;
