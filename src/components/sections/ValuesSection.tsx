"use client";

import {
  Lightbulb,
  Star,
  Globe,
  BookOpen,
  Target,
  type LucideIcon,
} from "lucide-react";
import { VALUES } from "@/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  Lightbulb,
  Star,
  Globe,
  BookOpen,
  Target,
};

export function ValuesSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="valeurs" className="relative py-24 lg:py-32 bg-slate-950 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.03),transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={cn(
            "flex flex-col items-center mb-16 transition-all duration-700",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <SectionHeading
            badge="Nos Valeurs"
            title="Ce qui nous guide chaque jour"
            subtitle="Des valeurs ancrées dans la réalité africaine et tournées vers un avenir numérique inclusif et souverain."
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {VALUES.map((value, i) => {
            const Icon = ICONS[value.icon];
            return (
              <div
                key={value.id}
                className={cn(
                  "group relative bg-slate-900 border border-white/5 rounded-2xl p-6 flex flex-col gap-4",
                  "hover:border-amber-400/30 hover:-translate-y-1 transition-all duration-300",
                  "opacity-0 animate-fade-up"
                )}
                style={{ animationDelay: `${i * 100}ms`, animationFillMode: "forwards" }}
              >
                <div className="w-10 h-10 bg-amber-400/10 rounded-xl flex items-center justify-center group-hover:bg-amber-400/20 transition-colors">
                  <Icon className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h3 className="text-white font-bold mb-2">{value.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{value.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
