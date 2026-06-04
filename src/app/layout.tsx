import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CIVITAS — L'Intelligence Artificielle au service de l'Afrique",
  description:
    "CIVITAS est une start-up africaine spécialisée dans l'IA, la transformation numérique, l'automatisation des processus et le développement des compétences technologiques. Innover, Former, Transformer.",
  keywords: [
    "intelligence artificielle",
    "IA Afrique",
    "transformation numérique",
    "automatisation",
    "formation IA",
    "CIVITAS",
    "Gabon",
    "Afrique",
  ],
  authors: [{ name: "NZILA NGALA Amour Samuel" }],
  openGraph: {
    title: "CIVITAS — L'Intelligence Artificielle au service de l'Afrique",
    description:
      "Démocratiser l'IA pour les entreprises, institutions et talents africains.",
    type: "website",
    locale: "fr_FR",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="h-full">
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
