import { Zap, Mail, MapPin, Globe } from "lucide-react";
import { NAV_ITEMS } from "@/data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-amber-400 rounded-lg flex items-center justify-center shadow-lg shadow-amber-400/20">
                <Zap className="w-5 h-5 text-slate-950" strokeWidth={2.5} />
              </div>
              <span className="font-display text-xl font-bold text-white tracking-tight">
                CIVITAS
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              L&apos;Intelligence Artificielle au service de l&apos;Afrique. Innover, Former, Transformer.
            </p>
            <div className="flex flex-col gap-2 mt-2">
              <a
                href="mailto:contact@civitas-ai.africa"
                className="flex items-center gap-2 text-slate-400 hover:text-amber-400 transition-colors text-sm"
              >
                <Mail className="w-4 h-4 shrink-0" />
                contact@civitas-ai.africa
              </a>
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <MapPin className="w-4 h-4 shrink-0" />
                Libreville, Gabon
              </div>
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <Globe className="w-4 h-4 shrink-0" />
                Présence panafricaine
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase">
              Navigation
            </h3>
            <ul className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-slate-400 hover:text-amber-400 transition-colors text-sm"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Devise */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase">
              Notre Devise
            </h3>
            <blockquote className="border-l-2 border-amber-400 pl-4">
              <p className="text-white font-display text-lg font-semibold leading-snug">
                « Innover, Former, Transformer »
              </p>
              <cite className="text-slate-500 text-sm mt-2 block not-italic">
                Parce que l&apos;avenir appartient à ceux qui maîtrisent les technologies qui façonnent le monde de demain.
              </cite>
            </blockquote>
          </div>
        </div>

        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {year} CIVITAS. Tous droits réservés.
          </p>
          <p className="text-slate-600 text-xs">
            Fondée par NZILA NGALA Amour Samuel · Gabon, Afrique
          </p>
        </div>
      </div>
    </footer>
  );
}
