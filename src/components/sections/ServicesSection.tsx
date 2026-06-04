"use client";

import {
  Brain,
  Cog,
  Code2,
  GraduationCap,
  LineChart,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import { SERVICES } from "@/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  Brain,
  Cog,
  Code2,
  GraduationCap,
  LineChart,
};

export function ServicesSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="services" className="relative py-24 lg:py-32 bg-slate-950 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(251,191,36,0.04),transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={cn(
            "flex flex-col items-center mb-16 transition-all duration-700",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <SectionHeading
            badge="Nos Domaines d'Intervention"
            title="Des solutions pour chaque défi"
            subtitle="Cinq axes d'expertise pour accompagner votre transformation numérique et votre adoption de l'Intelligence Artificielle."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon];
            return (
              <ServiceCard
                key={service.id}
                service={service}
                Icon={Icon}
                delay={i * 80}
                globalVisible={isInView}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  Icon,
  delay,
  globalVisible,
}: {
  service: (typeof SERVICES)[number];
  Icon: LucideIcon;
  delay: number;
  globalVisible: boolean;
}) {
  return (
    <div
      className={cn(
        "group relative bg-slate-900 border border-white/5 rounded-2xl p-6 flex flex-col gap-5",
        "hover:border-amber-400/20 hover:bg-slate-800/50 transition-all duration-400",
        "opacity-0 translate-y-8",
        globalVisible && "animate-fade-up"
      )}
      style={{ animationDelay: `${delay}ms`, animationFillMode: "forwards" }}
    >
      {/* Icon */}
      <div className="w-11 h-11 bg-amber-400/10 rounded-xl flex items-center justify-center group-hover:bg-amber-400/20 transition-colors">
        <Icon className="w-5 h-5 text-amber-400" />
      </div>

      {/* Content */}
      <div className="flex flex-col gap-2">
        <h3 className="font-display text-lg font-bold text-white">{service.title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed">{service.description}</p>
      </div>

      {/* Features */}
      <ul className="flex flex-col gap-2 mt-auto">
        {service.features.map((feature, i) => (
          <li key={i} className="flex items-center gap-2 text-slate-400 text-xs">
            <CheckCircle2 className="w-3.5 h-3.5 text-amber-400/70 shrink-0" />
            {feature}
          </li>
        ))}
      </ul>

      {/* Hover accent */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-amber-400/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-b-2xl" />
    </div>
  );
}
