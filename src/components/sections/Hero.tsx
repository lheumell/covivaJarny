import * as React from "react";
import Image from "next/image";
import Container from "../layout/Container";
import Navigation from "./Navigation";

type HeroProps = {
  storeImageSrc?: string;
};

const Hero: React.FC<HeroProps> = ({ storeImageSrc = "/home.jpg" }) => {
  return (
    <section className="relative overflow-visible text-white">
     <Navigation />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -left-24 -top-32 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute right-[-6rem] top-10 h-80 w-80 rounded-full bg-[color:var(--brand-orange)]/10 blur-[120px]" />
        <div className="absolute left-20 bottom-[-8rem] h-64 w-64 rounded-full bg-[color:var(--brand-yellow)]/10 blur-2xl" />
      </div>

      <div className="relative min-h-[600px] md:min-h-[700px] rounded-b-[60px] md:rounded-b-[80px] overflow-hidden">
        {/* Image de fond */}
        <div className="absolute inset-0">
          <Image
            src={storeImageSrc}
            alt="Agence Coviva Jarny"
            fill
            className="object-cover"
            priority
          />
          {/* Overlay gradient pour lisibilité */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent" />
        </div>

        {/* Contenu par-dessus l'image */}
        <Container className="relative z-10 flex min-h-[600px] md:min-h-[700px] items-center py-16 md:py-24">
          <div className="max-w-3xl space-y-6 pt-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.18em] text-[color:var(--brand-yellow)] backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[color:var(--brand-orange)]" />
              Agence Coviva Jarny
            </div>

            <div className="space-y-3">
              <p className="text-sm font-medium text-white/90">Présents aux côtés des familles depuis 2019</p>
              <h1 className="text-4xl font-extrabold leading-[1.05] drop-shadow-lg md:text-6xl lg:text-7xl">
                AGENCE COVIVA JARNY
                <br />
                <span className="text-[color:var(--brand-yellow)]">DEPUIS 2019,</span>
                <br />
                VOTRE SOUTIEN À DOMICILE
                <br />
                DE QUALITÉ !
              </h1>
            </div>

            <p className="max-w-2xl text-lg text-white/90 drop-shadow-md md:text-xl">
              Une équipe locale attentive et réactive, pour des services à domicile humains et fiables : aide aux
              gestes du quotidien, accompagnement personnalisé et présence rassurante pour vos proches.
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-4">
              <div className="rounded-2xl border border-white/20 bg-black/40 px-5 py-4 backdrop-blur-md">
                <p className="text-sm font-semibold text-[color:var(--brand-yellow)]">Interventions réactives</p>
                <p className="text-sm text-white/90">Des réponses rapides et adaptées aux besoins de chaque famille.</p>
              </div>
              <div className="rounded-2xl border border-white/20 bg-black/40 px-5 py-4 backdrop-blur-md">
                <p className="text-sm font-semibold text-[color:var(--brand-yellow)]">Proximité assurée</p>
                <p className="text-sm text-white/90">Une agence à taille humaine, engagée auprès des Jarnysiens.</p>
              </div>
            </div>
          </div>
        </Container>

        {/* Badge animé */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 md:left-auto md:right-8 md:translate-x-0 z-10 flex items-center gap-3 rounded-full border border-white/20 bg-black/60 px-4 py-2 text-sm backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-[color:var(--brand-green)] animate-pulse" />
          Présence locale renforcée
        </div>
      </div>
    </section>
  );
};

export default Hero;
