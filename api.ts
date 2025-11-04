import { Project, NewsArticle, Testimonial, CrmContact, User, SiteSettings } from './types';
import { PROJECTS_DATA, NEWS_DATA, TESTIMONIALS_DATA, CRM_DATA, USERS_DATA } from './constants';

const PROJECTS_KEY = 'remar_projects';
const NEWS_KEY = 'remar_news';
const TESTIMONIALS_KEY = 'remar_testimonials';
const CRM_KEY = 'remar_crm';
const USERS_KEY = 'remar_users';
const SETTINGS_KEY = 'remar_settings';

const DEFAULT_SETTINGS: SiteSettings = {
    logo: null,
    navigation: [
        { id: 1, label: 'Início', href: '#' },
        {
            id: 2, label: 'Sobre Nós', subMenu: [
                { id: 201, label: 'Missão & Visão', href: '#' },
                { id: 202, label: 'História de Remar', href: '#' },
                { id: 203, label: 'Como Funciona', href: '#' },
                { id: 204, label: 'Princípios e Valores', href: '#' },
                { id: 205, label: 'Financiamento', href: '#' },
                { id: 206, label: 'Memórias', href: '#' },
                { id: 207, label: 'Nossa Fé', href: '#' },
            ]
        },
        {
            id: 3, label: 'Programas / Projetos', subMenu: [
                { id: 301, label: 'Anjos da Noite “SOS”', href: '#' },
                { id: 302, label: 'Apoio a Reclusos', href: '#' },
                { id: 303, label: 'Campanhas Contra a Droga', href: '#' },
                { id: 304, label: 'Ceia de Natal', href: '#' },
                { id: 305, label: 'Centros de Acolhimento', href: '#' },
                { id: 306, label: 'Contentores de Ajuda Humanitária', href: '#' },
                { id: 307, label: 'Mãos Abertas', href: '#' },
                { id: 308, label: 'Atendimento às Pessoas com AIDS', href: '#' },
                { id: 309, label: 'Voluntariado', href: '#' },
                { id: 310, label: 'Reinserção Social', href: '#' },
                { id: 311, label: 'P.A.C. (Apadrinhamento de Crianças)', href: '#' },
            ]
        },
        {
            id: 4, label: 'Multimédia', subMenu: [
                { id: 401, label: 'Vídeos', href: '#' },
                { id: 402, label: 'Fotografias', href: '#' },
            ]
        },
        {
            id: 5, label: 'Notícias', subMenu: [
                { id: 501, label: 'Notícias Moçambique', href: '#' },
                { id: 502, label: 'Notícias Cabo Verde', href: '#' },
                { id: 503, label: 'Notícias Suazilândia', href: '#' },
            ]
        },
        { id: 6, label: 'Lojas Solidárias', href: '#' },
        { id: 7, label: 'Contacto', href: '#' },
    ],
    hero: {
        title: 'Transformando Vidas em Angola',
        subtitle: 'Junte-se a nós na missão de restaurar a esperança e dignidade de quem mais precisa.',
        buttonText: 'Faça a Diferença',
        backgroundImageUrl: 'https://picsum.photos/seed/community/1600/900',
    },
    cooperation: {
        title: '– COOPERAÇÃO INTERNACIONAL',
        subtitle: 'Trabalhamos em união global para levar ajuda a quem mais precisa.',
        countries: [
            { id: 1, name: 'Angola' },
            { id: 2, name: 'África do Sul' },
            { id: 3, name: 'Belize' },
            { id: 4, name: 'Cabo Verde' },
            { id: 5, name: 'eSwatini' },
            { id: 6, name: 'Filipinas' },
            { id: 7, name: 'Hong Kong' },
            { id: 8, name: 'Moçambique' },
        ]
    },
    footerSlogan: 'Ajudando a restaurar vidas em Angola desde [Ano].',
    footerContactInfo: {
        address: 'Rua da Esperança, 123, Luanda, Angola',
        email: 'geral@remar.ao',
        phone: '+244 9XX XXX XXX'
    },
    footerSocialLinks: {
        facebook: '#',
        instagram: '#',
        youtube: '#'
    },
    footerPartnersTitle: 'PARCEIROS',
    partners: [
        { id: 1, name: 'Parceiro 1', logoUrl: 'https://via.placeholder.com/120x50/cccccc/1f1f1f?text=Parceiro+1' },
        { id: 2, name: 'Parceiro 2', logoUrl: 'https://via.placeholder.com/120x50/cccccc/1f1f1f?text=Parceiro+2' },
        { id: 3, name: 'Parceiro 3', logoUrl: 'https://via.placeholder.com/120x50/cccccc/1f1f1f?text=Parceiro+3' },
        { id: 4, name: 'Parceiro 4', logoUrl: 'https://via.placeholder.com/120x50/cccccc/1f1f1f?text=Parceiro+4' },
    ],
    footerNewsletterTitle: 'Subscreva à nossa Newsletter',
    footerNewsletterText: 'Receba as nossas últimas notícias e saiba como o seu apoio está a fazer a diferença.',
    footerLinksTitle: 'LINKS RÁPIDOS',
    footerSupportTitle: 'APOIE A CAUSA',
    footerSupportText: 'A sua contribuição faz a diferença. Junte-se a nós!',
};


// Initialize with default data if localStorage is empty
export const initializeData = () => {
    if (!localStorage.getItem(PROJECTS_KEY)) {
        localStorage.setItem(PROJECTS_KEY, JSON.stringify(PROJECTS_DATA));
    }
    if (!localStorage.getItem(NEWS_KEY)) {
        localStorage.setItem(NEWS_KEY, JSON.stringify(NEWS_DATA));
    }
    if (!localStorage.getItem(TESTIMONIALS_KEY)) {
        localStorage.setItem(TESTIMONIALS_KEY, JSON.stringify(TESTIMONIALS_DATA));
    }
    if (!localStorage.getItem(CRM_KEY)) {
        localStorage.setItem(CRM_KEY, JSON.stringify(CRM_DATA));
    }
     if (!localStorage.getItem(USERS_KEY)) {
        localStorage.setItem(USERS_KEY, JSON.stringify(USERS_DATA));
    }
    if (!localStorage.getItem(SETTINGS_KEY)) {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(DEFAULT_SETTINGS));
    }
};

// Generic function to get items
const getItems = <T>(key: string): T[] => {
    const items = localStorage.getItem(key);
    return items ? JSON.parse(items) : [];
};

// Generic function to save items
const saveItems = <T>(key: string, data: T[]) => {
    localStorage.setItem(key, JSON.stringify(data));
};

// Site Settings functions
export const getSiteSettings = (): SiteSettings => {
    const settings = localStorage.getItem(SETTINGS_KEY);
    const savedSettings = settings ? JSON.parse(settings) : {};
    // Deep merge to handle nested objects and ensure all keys from default settings are present
    const mergedSettings = {
        ...DEFAULT_SETTINGS,
        ...savedSettings,
        hero: { ...DEFAULT_SETTINGS.hero, ...savedSettings.hero },
        cooperation: { ...DEFAULT_SETTINGS.cooperation, ...savedSettings.cooperation },
        footerContactInfo: { ...DEFAULT_SETTINGS.footerContactInfo, ...savedSettings.footerContactInfo },
        footerSocialLinks: { ...DEFAULT_SETTINGS.footerSocialLinks, ...savedSettings.footerSocialLinks },
        navigation: savedSettings.navigation || DEFAULT_SETTINGS.navigation,
        partners: savedSettings.partners || DEFAULT_SETTINGS.partners,
    };
    return mergedSettings;
};


export const updateSiteSettings = (newSettings: SiteSettings) => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(newSettings));
};


// Project functions
export const getProjects = (): Project[] => getItems<Project>(PROJECTS_KEY);
export const addProject = (project: Omit<Project, 'id'>) => {
    const projects = getProjects();
    const newProject = { ...project, id: Date.now() };
    saveItems(PROJECTS_KEY, [...projects, newProject]);
};
export const updateProject = (updatedProject: Project) => {
    const projects = getProjects();
    const updatedProjects = projects.map(p => p.id === updatedProject.id ? updatedProject : p);
    saveItems(PROJECTS_KEY, updatedProjects);
};
export const deleteProject = (id: number) => {
    const projects = getProjects();
    saveItems(PROJECTS_KEY, projects.filter(p => p.id !== id));
};

// News functions
export const getNews = (): NewsArticle[] => getItems<NewsArticle>(NEWS_KEY);
export const addNews = (article: Omit<NewsArticle, 'id'>) => {
    const news = getNews();
    const newArticle = { ...article, id: Date.now() };
    saveItems(NEWS_KEY, [...news, newArticle]);
};
export const updateNews = (updatedArticle: NewsArticle) => {
    const news = getNews();
    const updatedNews = news.map(n => n.id === updatedArticle.id ? updatedArticle : n);
    saveItems(NEWS_KEY, updatedNews);
};
export const deleteNews = (id: number) => {
    const news = getNews();
    saveItems(NEWS_KEY, news.filter(n => n.id !== id));
};

// Testimonial functions
export const getTestimonials = (): Testimonial[] => getItems<Testimonial>(TESTIMONIALS_KEY);
export const addTestimonial = (testimonial: Omit<Testimonial, 'id'>) => {
    const testimonials = getTestimonials();
    const newTestimonial = { ...testimonial, id: Date.now() };
    saveItems(TESTIMONIALS_KEY, [...testimonials, newTestimonial]);
};
export const updateTestimonial = (updatedTestimonial: Testimonial) => {
    const testimonials = getTestimonials();
    const updatedTestimonials = testimonials.map(t => t.id === updatedTestimonial.id ? updatedTestimonial : t);
    saveItems(TESTIMONIALS_KEY, updatedTestimonials);
};
export const deleteTestimonial = (id: number) => {
    const testimonials = getTestimonials();
    saveItems(TESTIMONIALS_KEY, testimonials.filter(t => t.id !== id));
};

// CRM functions
export const getCrmContacts = (): CrmContact[] => getItems<CrmContact>(CRM_KEY);
export const addCrmContact = (contact: Omit<CrmContact, 'id'>) => {
    const contacts = getCrmContacts();
    const newContact = { ...contact, id: Date.now() };
    saveItems(CRM_KEY, [newContact, ...contacts]);
};
export const updateCrmContact = (updatedContact: CrmContact) => {
    const contacts = getCrmContacts();
    const updatedContacts = contacts.map(c => c.id === updatedContact.id ? updatedContact : c);
    saveItems(CRM_KEY, updatedContacts);
};
export const deleteCrmContact = (id: number) => {
    const contacts = getCrmContacts();
    saveItems(CRM_KEY, contacts.filter(c => c.id !== id));
};

// User functions
export const getUsers = (): User[] => getItems<User>(USERS_KEY);
export const addUser = (user: Omit<User, 'id'>) => {
    const users = getUsers();
    const newUser = { ...user, id: Date.now() };
    saveItems(USERS_KEY, [...users, newUser]);
};
export const updateUser = (updatedUser: User) => {
    const users = getUsers();
    const updatedUsers = users.map(u => u.id === updatedUser.id ? updatedUser : u);
    saveItems(USERS_KEY, updatedUsers);
};
export const deleteUser = (id: number) => {
    const users = getUsers();
    saveItems(USERS_KEY, users.filter(u => u.id !== id));
};