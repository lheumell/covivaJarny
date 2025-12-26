import Image from "next/image";
import Container from "../layout/Container";

type LabelBadge = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

type ReassuranceProps = {
  labels?: LabelBadge[];
};

const proofs = [
  {
    title: "Équipe qualifiée & de confiance",
    detail: "Auxiliaires diplômés, formés en continu et suivis par un coordinateur dédié.",
    icon: "🧑‍⚕️",
  },
  {
    title: "Interventions sur Jarny et alentours",
    detail: "Présence rapide sur Jarny, Conflans, Homécourt et les communes voisines.",
    icon: "🚗",
  },
  {
    title: "Devis gratuit, sans engagement",
    detail: "Visite à domicile et proposition claire sous 48h, sans aucun frais caché.",
    icon: "📝",
  },
  {
    title: "Accompagnement personnalisé",
    detail: "Plan d’aide co-construit avec la famille et ajusté en fonction des besoins.",
    icon: "🤝",
  },
];

const Reassurance: React.FC<ReassuranceProps> = ({
  labels = [
    { src: "/ESUS-1.jpg", alt: "ESUS", width: 120, height: 60 },
    { src: "/FCA-1.jpg", alt: "FCA", width: 120, height: 60 },
    { src: "/qualite-1.jpg", alt: "Qualité", width: 120, height: 60 },
    { src: "/QUALISAP.jpg", alt: "QUALISAP", width: 120, height: 60 },
  ],
}) => {
  return (
    <section
      id="reassurance"
      className="relative overflow-hidden bg-gradient-to-br from-[#0f2822] via-[#104235] to-[#0c332a] py-16 text-white md:py-20"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-12 top-10 h-48 w-48 rounded-full bg-[color:var(--brand-yellow)]/10 blur-3xl" />
        <div className="absolute right-[-4rem] bottom-[-3rem] h-56 w-56 rounded-full bg-[color:var(--brand-orange)]/15 blur-[120px]" />
      </div>

      <Container className="relative space-y-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-yellow)]">
              Réassurance
              <span className="h-2 w-2 rounded-full bg-[color:var(--brand-orange)] animate-pulse" />
            </span>
            <h2 className="text-3xl font-bold leading-tight">Parce que la confiance se prouve au quotidien</h2>
            <p className="max-w-2xl text-base text-white/80">
              Des gestes professionnels, une présence locale et des engagements transparents pour vos proches.
            </p>
          </div>

          {labels.length > 0 && (
            <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">Nos labels</p>
              <div className="flex flex-wrap items-center gap-3">
                {labels.map((label) => (
                  <div
                    key={label.src + label.alt}
                    className="flex items-center justify-center rounded-xl bg-white/80 px-3 py-2 shadow-inner shadow-black/10"
                  >
                    <Image
                      src={label.src}
                      alt={label.alt}
                      width={label.width ?? 110}
                      height={label.height ?? 50}
                      className="h-auto w-auto max-h-10 object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {proofs.map((item) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/10 p-6 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-[color:var(--brand-yellow)]/60"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/10 opacity-70" aria-hidden />
              <div className="relative flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 text-2xl shadow-inner shadow-black/20">
                  <span className="transition-transform duration-300 group-hover:scale-110" aria-hidden>
                    {item.icon}
                  </span>
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-sm text-white/80 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
      
          <Container className="mt-20">
            <div className="relative overflow-hidden rounded-2xl border border-[color:var(--brand-orange)]/25 bg-gradient-to-r from-[#fff4e0] via-white to-[#fef6e8] px-6 py-6 sm:px-8 sm:py-7 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.3)]">
              <div className="pointer-events-none absolute -right-8 top-0 h-28 w-28 rounded-full bg-[color:var(--brand-orange)]/20 blur-3xl" />
              <div className="pointer-events-none absolute -left-10 bottom-0 h-24 w-24 rounded-full bg-[color:var(--brand-green)]/15 blur-3xl" />
              <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--brand-orange)]">
                    Besoin d&apos;un accompagnement ?
                  </p>
                  <p className="text-base text-[color:var(--brand-dark)]">Discutons de vos besoins, on vous rappelle rapidement.</p>
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full bg-[color:var(--brand-green)] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-black/15 transition hover:-translate-y-0.5 hover:bg-[#0f5f4e]"
                >
                  Être rappelé
                </a>
              </div>
            </div>
          </Container>
       
    </section>
  );
};

export default Reassurance;
