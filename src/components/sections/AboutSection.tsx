"use client";

import { Award, ArrowRight } from "lucide-react";
import { TEAM } from "@/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { Button } from "@/components/ui/Button";

export function AboutSection() {
  const { ref, isInView } = useInView({ threshold: 0.15 });
  const scrollTo = useSmoothScroll();
  const founder = TEAM[0];

  return (
    <section id="apropos" className="relative py-24 lg:py-32 bg-slate-900 overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-40 bg-gradient-to-b from-transparent via-amber-400 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left: Founder card */}
          <div
            className={cn(
              "transition-all duration-700",
              isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            )}
          >
            <div className="relative bg-slate-950 border border-white/5 rounded-3xl p-8 overflow-hidden">
              {/* Glow */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-amber-400/5 blur-3xl rounded-full" />

              {/* Avatar placeholder */}
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center mb-6 text-slate-950 font-display font-black text-2xl shadow-xl shadow-amber-400/20">
                AN
              </div>

              <h3 className="font-display text-2xl font-bold text-white mb-1">
                {founder.name}
              </h3>
              <p className="text-amber-400 text-sm font-semibold mb-4">{founder.role}</p>

              <p className="text-slate-400 text-sm leading-relaxed mb-6">{founder.bio}</p>

              {/* Credentials */}
              <div className="flex flex-col gap-2">
                {founder.credentials.map((cred, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <Award className="w-4 h-4 text-amber-400 shrink-0" />
                    <span className="text-slate-300 text-sm">{cred}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Company story */}
          <div
            className={cn(
              "flex flex-col gap-6 transition-all duration-700 delay-150",
              isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            )}
          >
            <SectionHeading
              badge="À propos de CIVITAS"
              title="Née d'une conviction : l'Afrique doit créer ses propres solutions"
              align="left"
              titleClassName="text-2xl md:text-3xl"
            />
            <p className="text-slate-400 leading-relaxed">
              CIVITAS est une start-up spécialisée dans les solutions d&apos;Intelligence
              Artificielle, la transformation numérique, l&apos;automatisation des processus et
              le développement des compétences technologiques.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Dans un contexte où l&apos;Intelligence Artificielle transforme profondément les
              métiers, les entreprises, l&apos;éducation et les administrations, notre vocation
              est d&apos;accompagner les organisations et les individus dans l&apos;adoption de
              ces nouvelles technologies.
            </p>
            <p className="text-slate-300 font-medium">
              Notre ambition : rendre l&apos;Intelligence Artificielle{" "}
              <span className="text-amber-400">accessible, utile et concrète</span> pour tous.
            </p>

            <Button
              variant="outline"
              size="md"
              className="w-fit"
              onClick={() => scrollTo("#contact")}
            >
              Travailler avec nous
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
