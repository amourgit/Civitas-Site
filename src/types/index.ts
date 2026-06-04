export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
}

export interface Value {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface Objective {
  id: string;
  phase: "court" | "long";
  title: string;
  description: string;
  timeline: string;
}

export interface Stat {
  value: string;
  label: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  credentials: string[];
  image?: string;
}
