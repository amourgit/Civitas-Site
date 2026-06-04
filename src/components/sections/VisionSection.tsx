"use client";

import { Globe2, Target } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";

export function VisionSection() {
  const { ref, isInView } = useInView({ threshold: 0.15 });

  return (
    <section id="vision" className="relative py-24 lg:py-32 bg-slate-900 overflow-hidden">
      {/* Subtle left accent */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-40 bg-gradient-to-b from-transparent via-amber-400 to-transparent" />

      <div
        ref={ref}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
      >
        {/* Vision */}
        <div
          className={cn(
            "flex flex-col gap-6 transition-all duration-700",
            isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
          )}
        >
          <div className="inline-flex w-12 h-12 bg-amber-400/10 rounded-xl items-center justify-center">
            <Globe2 className="w-6 h-6 text-amber-400" />
          </div>
          <SectionHeading
            badge="Notre Vision"
            title="Une Afrique actrice de la révolution numérique"
            align="left"
            titleClassName="text-2xl md:text-3xl lg:text-4xl"
          />
          <p className="text-slate-400 leading-relaxed">
            Construire une Afrique où chaque citoyen, chaque entreprise et chaque institution
            peut exploiter pleinement le potentiel des technologies numériques et de
            l&apos;Intelligence Artificielle pour améliorer sa productivité, sa compétitivité et
            sa qualité de vie.
          </p>
          <p className="text-slate-400 leading-relaxed">
            Nous croyons que les compétences numériques et l&apos;IA constituent aujourd&apos;hui
            l&apos;un des plus grands leviers de développement économique et social du continent.
          </p>
        </div>

        {/* Mission */}
        <div
          className={cn(
            "flex flex-col gap-6 transition-all duration-700 delay-200",
            isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
          )}
        >
          <div className="inline-flex w-12 h-12 bg-amber-400/10 rounded-xl items-center justify-center">
            <Target className="w-6 h-6 text-amber-400" />
          </div>
          <SectionHeading
            badge="Notre Mission"
            title="Démocratiser l'IA pour les organisations africaines"
            align="left"
            titleClassName="text-2xl md:text-3xl lg:text-4xl"
          />

          <ul className="flex flex-col gap-3">
            {[
              "Former les talents africains aux technologies émergentes",
              "Développer des solutions intelligentes adaptées aux réalités africaines",
              "Accompagner les entreprises dans leur transformation numérique",
              "Favoriser l'innovation et l'entrepreneuriat technologique",
              "Contribuer à l'émergence d'un écosystème numérique africain durable",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-300 text-sm leading-relaxed">
                <div className="w-5 h-5 rounded-full bg-amber-400/20 flex items-center justify-center shrink-0 mt-0.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                </div>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
