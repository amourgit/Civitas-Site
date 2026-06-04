"use client";

import { useState } from "react";
import { Clock, Telescope } from "lucide-react";
import { OBJECTIVES } from "@/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";

export function ObjectivesSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [activePhase, setActivePhase] = useState<"court" | "long">("court");

  const filtered = OBJECTIVES.filter((o) => o.phase === activePhase);

  return (
    <section id="objectifs" className="relative py-24 lg:py-32 bg-slate-900 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(251,191,36,0.04),transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={cn(
            "flex flex-col items-center mb-12 transition-all duration-700",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <SectionHeading
            badge="Nos Objectifs"
            title="Une trajectoire ambitieuse"
            subtitle="Des objectifs concrets à court terme et une vision transformatrice à long terme pour l'Afrique numérique."
          />
        </div>

        {/* Phase toggle */}
        <div className="flex items-center justify-center mb-10">
          <div className="bg-slate-950 border border-white/10 rounded-xl p-1 flex gap-1">
            <button
              onClick={() => setActivePhase("court")}
              className={cn(
                "flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200",
                activePhase === "court"
                  ? "bg-amber-400 text-slate-950"
                  : "text-slate-400 hover:text-white"
              )}
            >
              <Clock className="w-4 h-4" />
              Court terme (1–3 ans)
            </button>
            <button
              onClick={() => setActivePhase("long")}
              className={cn(
                "flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200",
                activePhase === "long"
                  ? "bg-amber-400 text-slate-950"
                  : "text-slate-400 hover:text-white"
              )}
            >
              <Telescope className="w-4 h-4" />
              Long terme (5–15 ans)
            </button>
          </div>
        </div>

        {/* Objectives grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((obj, i) => (
            <div
              key={obj.id}
              className={cn(
                "bg-slate-950 border border-white/5 rounded-2xl p-6 flex flex-col gap-4",
                "hover:border-amber-400/20 transition-all duration-300",
                "opacity-0 animate-fade-up"
              )}
              style={{ animationDelay: `${i * 80}ms`, animationFillMode: "forwards" }}
            >
              <div className="flex items-center justify-between">
                <span className="text-amber-400 font-display text-3xl font-black opacity-20">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-slate-600 text-xs font-mono">{obj.timeline}</span>
              </div>
              <h3 className="text-white font-semibold leading-snug">{obj.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{obj.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
