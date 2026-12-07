export interface NavLink {
  id: string;
  label: string;
}

export interface ContactLink {
  label: string;
  value: string;
  href: string;
}

export interface Role {
  title: string;
  company: string;
  period: string;
  location: string;
  stack: string[];
  points: string[];
}

export type ProductArt = 'chart' | 'migrate' | 'table' | 'flow' | 'chat' | 'stock';

export interface Product {
  name: string;
  art: ProductArt;
  kind: string;
  summary: string;
  stack: string[];
  company: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Fact {
  value: string;
  label: string;
}
