import { Project, NewsArticle, Testimonial, CrmContact, User } from './types';

export const PROJECTS_DATA: Project[] = [
  {
    id: 1,
    title: 'Apoio Alimentar',
    description: 'Distribuição de cestas básicas para famílias carentes nas comunidades de Luanda.',
    imageUrl: 'https://picsum.photos/seed/food/400/300',
  },
  {
    id: 2,
    title: 'Educação para Todos',
    description: 'Programas de reforço escolar e alfabetização para crianças e jovens em situação de vulnerabilidade.',
    imageUrl: 'https://picsum.photos/seed/education/400/300',
  },
  {
    id: 3,
    title: 'Abrigo e Acolhimento',
    description: 'Oferecemos um lar seguro e apoio integral para pessoas em situação de rua.',
    imageUrl: 'https://picsum.photos/seed/shelter/400/300',
  },
];

export const NEWS_DATA: NewsArticle[] = [
  {
    id: 1,
    title: 'Campanha de Inverno 2024',
    date: '15 de Junho, 2024',
    excerpt: 'Lançamos a nossa campanha anual de inverno para recolha de agasalhos e cobertores. A sua ajuda aquece!',
    imageUrl: 'https://picsum.photos/seed/winter/400/300',
  },
  {
    id: 2,
    title: 'Inauguração de Novo Centro',
    date: '02 de Maio, 2024',
    excerpt: 'Com grande alegria, inauguramos um novo centro de acolhimento na província de Benguela.',
    imageUrl: 'https://picsum.photos/seed/center/400/300',
  },
  {
    id: 3,
    title: 'Parceria com Empresas Locais',
    date: '10 de Abril, 2024',
    excerpt: 'Firmamos novas parcerias com empresas angolanas para fortalecer o nosso impacto social.',
    imageUrl: 'https://picsum.photos/seed/partnership/400/300',
  },
];

export const TESTIMONIALS_DATA: Testimonial[] = [
    {
        id: 1,
        quote: 'A Remar mudou a minha vida. Deram-me não só um teto, mas uma nova esperança e uma família. Hoje, sou voluntário para retribuir.',
        author: 'João K.',
        role: 'Beneficiário e Voluntário',
    },
    {
        id: 2,
        quote: 'Como doadora, ver o impacto direto da minha contribuição na vida das pessoas é incrivelmente gratificante. A transparência da Remar é exemplar.',
        author: 'Maria S.',
        role: 'Doadora Recorrente',
    },
    {
        id: 3,
        quote: 'Ser voluntária na Remar ensinou-me o verdadeiro significado de comunidade e serviço. Cada dia é uma lição de humanidade.',
        author: 'Ana P.',
        role: 'Voluntária',
    }
];

export const CRM_DATA: CrmContact[] = [
    {
        id: 1,
        name: 'Carlos Manuel',
        email: 'carlos.m@example.com',
        message: 'Gostaria de saber como posso fazer uma doação de bens alimentares. Onde posso entregar?',
        status: 'Novo',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 2 days ago
    },
    {
        id: 2,
        name: 'Isabel Domingos',
        email: 'isabel.d@example.com',
        message: 'Estou interessada em ser voluntária nos vossos programas de educação. Tenho disponibilidade aos fins de semana.',
        status: 'Contactado',
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 5 days ago
    }
];

export const USERS_DATA: User[] = [
    { id: 1, name: 'Admin Principal', email: 'admin@remar.ao', role: 'Admin' },
    { id: 2, name: 'João Editor', email: 'joao@remar.ao', role: 'Editor' },
];