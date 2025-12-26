import * as React from "react";
import Image from "next/image";
import Container from "../layout/Container";
import Navigation from "./Navigation";

type HeroProps = {
  storeImageSrc?: string;
};

const Hero: React.FC<HeroProps> = ({ storeImageSrc = "/home.jpg" }) => {
  return (
    <section className="relative overflow-x-hidden overflow-y-visible text-white">
     <Navigation />
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -left-24 -top-32 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute right-[-6rem] top-10 h-80 w-80 rounded-full bg-[color:var(--brand-orange)]/10 blur-[120px]" />
        <div className="absolute left-20 bottom-[-8rem] h-64 w-64 rounded-full bg-[color:var(--brand-yellow)]/10 blur-2xl" />
      </div>

      <div className="relative min-h-[500px] sm:min-h-[600px] md:min-h-[700px] lg:min-h-[750px] rounded-b-[40px] sm:rounded-b-[60px] md:rounded-b-[80px] overflow-hidden bg-gradient-to-br from-[#0f2822] via-[#115f49] to-[#0b2f26]">
        {/* Image de fond - cachée sur mobile, visible à partir de sm */}
        <div className="absolute inset-0 hidden sm:block">
          <Image
            src={storeImageSrc}
            alt="Agence Coviva Jarny"
            fill
            className="object-cover object-center"
            priority
          />
          {/* Overlay gradient pour lisibilité */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/25 to-transparent md:from-black/40 md:via-black/20" />
        </div>

        {/* Contenu par-dessus l'image */}
        <Container className="relative z-10 flex min-h-[500px] sm:min-h-[600px] md:min-h-[700px] lg:min-h-[750px] items-center py-12 sm:py-16 md:py-24">
          <div className="max-w-full sm:max-w-2xl md:max-w-3xl space-y-4 sm:space-y-5 md:space-y-6 pt-16 sm:pt-12 md:pt-8">
            <div className="inline-flex items-center gap-2 sm:gap-3 rounded-full border border-white/20 bg-white/10 px-3 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs uppercase tracking-[0.18em] text-[color:var(--brand-yellow)] backdrop-blur-md">
              <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[color:var(--brand-orange)]" />
              Agence Coviva Jarny
            </div>

            <div className="space-y-2 sm:space-y-3">
              <p className="text-xs sm:text-sm font-medium text-white/90">Présents aux côtés des familles depuis 2019</p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.05] drop-shadow-lg">
                AGENCE COVIVA JARNY
                <br />
                <span className="text-[color:var(--brand-yellow)]">DEPUIS 2019,</span>
                <br />
                VOTRE SOUTIEN À DOMICILE
                <br />
                DE QUALITÉ !
              </h1>
            </div>

            <p className="max-w-full sm:max-w-xl md:max-w-2xl text-base sm:text-lg md:text-xl text-white/90 drop-shadow-md leading-relaxed">
              Une équipe locale attentive et réactive, pour des services à domicile humains et fiables : aide aux
              gestes du quotidien, accompagnement personnalisé et présence rassurante pour vos proches.
            </p>

            <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-3 sm:pt-4">
              <div className="rounded-xl sm:rounded-2xl border border-white/20 bg-black/40 px-4 sm:px-5 py-3 sm:py-4 backdrop-blur-md">
              <p className="text-xs sm:text-sm font-semibold text-[color:var(--brand-yellow)]">Interventions réactives</p>
              <p className="text-xs sm:text-sm text-white/90">Des réponses rapides et adaptées aux besoins de chaque famille.</p>
              </div>
              <div className="rounded-xl sm:rounded-2xl border border-white/20 bg-black/40 px-4 sm:px-5 py-3 sm:py-4 backdrop-blur-md">
              <p className="text-xs sm:text-sm font-semibold text-[color:var(--brand-yellow)]">Proximité assurée</p>
              <p className="text-xs sm:text-sm text-white/90">Une agence à taille humaine, engagée auprès des Jarnysiens.</p>
              </div>
            </div>

            {/* Image visible uniquement sur mobile */}
            <div className="sm:hidden mt-6 relative overflow-hidden rounded-2xl border border-white/20 shadow-2xl">
              <div className="relative h-48 w-full">
                <Image
                  src={storeImageSrc}
                  alt="Agence Coviva Jarny"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
            </div>
          </div>
        </Container>

        {/* Badge animé */}
        <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 md:left-auto md:right-6 lg:right-8 md:translate-x-0 z-10 flex items-center gap-2 sm:gap-3 rounded-full border border-white/20 bg-black/60 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm backdrop-blur-md">
          <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[color:var(--brand-green)] animate-pulse" />
          <span className="hidden xs:inline">Présence locale renforcée</span>
          <span className="xs:hidden">Présence locale</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
