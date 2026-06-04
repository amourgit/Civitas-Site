"use client";

import { useState } from "react";
import { Send, Mail, MapPin, CheckCircle2, Loader2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";

type FormState = "idle" | "loading" | "success" | "error";

export function ContactSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [formState, setFormState] = useState<FormState>("idle");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();
    setFormState("loading");
    // Simulate async submit — replace with real API call
    await new Promise((res) => setTimeout(res, 1500));
    setFormState("success");
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-slate-950 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(251,191,36,0.05),transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={cn(
            "flex flex-col items-center mb-16 transition-all duration-700",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <SectionHeading
            badge="Contact"
            title="Parlons de votre projet"
            subtitle="Vous avez un projet, une question ou souhaitez en savoir plus ? Contactez-nous."
          />
        </div>

        <div
          className={cn(
            "grid grid-cols-1 lg:grid-cols-5 gap-10 transition-all duration-700 delay-200",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          {/* Contact info */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            <div className="flex flex-col gap-6">
              <ContactInfoItem
                icon={<Mail className="w-5 h-5 text-amber-400" />}
                label="Email"
                value="contact@civitas-ai.africa"
                href="mailto:contact@civitas-ai.africa"
              />
              <ContactInfoItem
                icon={<MapPin className="w-5 h-5 text-amber-400" />}
                label="Localisation"
                value="Libreville, Gabon — présence panafricaine"
              />
            </div>

            {/* Highlight box */}
            <div className="bg-amber-400/5 border border-amber-400/10 rounded-2xl p-6">
              <p className="text-amber-400 font-display font-bold text-lg mb-2">
                « Innover, Former, Transformer »
              </p>
              <p className="text-slate-400 text-sm leading-relaxed">
                Parce que l&apos;avenir appartient à ceux qui maîtrisent les technologies qui
                façonnent le monde de demain.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 bg-slate-900 border border-white/5 rounded-3xl p-8">
            {formState === "success" ? (
              <div className="flex flex-col items-center justify-center h-full gap-4 py-12 text-center">
                <CheckCircle2 className="w-16 h-16 text-amber-400" />
                <h3 className="text-white font-display text-2xl font-bold">Message envoyé !</h3>
                <p className="text-slate-400">
                  Merci pour votre message. Nous vous répondrons dans les plus brefs délais.
                </p>
                <button
                  onClick={() => {
                    setFormState("idle");
                    setForm({ name: "", email: "", subject: "", message: "" });
                  }}
                  className="text-amber-400 text-sm hover:underline"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormField label="Votre nom" name="name" value={form.name} onChange={handleChange} placeholder="Jean Dupont" />
                  <FormField label="Votre email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="jean@exemple.com" />
                </div>
                <FormField label="Sujet" name="subject" value={form.subject} onChange={handleChange} placeholder="Votre sujet" />
                <div className="flex flex-col gap-1.5">
                  <label className="text-slate-300 text-sm font-medium">Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Décrivez votre projet ou votre besoin..."
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/30 resize-none transition-colors"
                  />
                </div>
                <Button
                  size="lg"
                  onClick={handleSubmit}
                  disabled={formState === "loading" || !form.name || !form.email || !form.message}
                  className="w-full"
                >
                  {formState === "loading" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Envoi en cours…
                    </>
                  ) : (
                    <>
                      Envoyer le message
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function FormField({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-slate-300 text-sm font-medium">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/30 transition-colors"
      />
    </div>
  );
}

function ContactInfoItem({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 bg-amber-400/10 rounded-xl flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-slate-500 text-xs uppercase tracking-wider mb-0.5">{label}</p>
        {href ? (
          <a href={href} className="text-white hover:text-amber-400 transition-colors font-medium">
            {value}
          </a>
        ) : (
          <p className="text-white font-medium">{value}</p>
        )}
      </div>
    </div>
  );
}
