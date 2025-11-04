
export interface NavLink {
  href: string;
  label: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
}

export interface NewsArticle {
  id: number;
  title: string;
  date: string;
  excerpt: string;
  imageUrl: string;
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
}

export type CrmContactStatus = 'Novo' | 'Contactado' | 'Resolvido' | 'Pendente';

export interface CrmContact {
    id: number;
    name: string;
    email: string;
    message: string;
    status: CrmContactStatus;
    createdAt: string;
}

export interface User {
    id: number;
    name: string;
    email: string;
    role: 'Admin' | 'Editor';
}

// --- Novas interfaces para as definições do site ---

export interface FooterContactInfo {
    address: string;
    email: string;
    phone: string;
}

export interface FooterSocialLinks {
    facebook: string;
    instagram: string;
    youtube: string;
}

export interface Partner {
    id: number;
    name: string;
    logoUrl: string;
}

export interface SubMenuItem {
    id: number;
    label: string;
    href: string;
}

export interface MenuItem {
    id: number;
    label: string;
    href?: string;
    subMenu?: SubMenuItem[];
}

export interface HeroSettings {
    title: string;
    subtitle: string;
    buttonText: string;
    backgroundImageUrl: string;
}

export interface CooperationCountry {
    id: number;
    name: string;
}

export interface CooperationSettings {
    title: string;
    subtitle: string;
    countries: CooperationCountry[];
}


export interface SiteSettings {
    logo?: string | null;
    navigation: MenuItem[];
    hero: HeroSettings;
    cooperation: CooperationSettings;
    footerSlogan: string;
    footerContactInfo: FooterContactInfo;
    footerSocialLinks: FooterSocialLinks;
    footerPartnersTitle: string;
    partners: Partner[];
    footerNewsletterTitle: string;
    footerNewsletterText: string;
    footerLinksTitle: string;
    footerSupportTitle: string;
    footerSupportText: string;
}