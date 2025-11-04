
import React, { useState, useEffect } from 'react';
import { getProjects, getNews, getTestimonials, getCrmContacts, getUsers } from '../../api';
import { Project, NewsArticle, Testimonial, CrmContact, User } from '../../types';

type Item = Project | NewsArticle | Testimonial | CrmContact | User;

const StatCard: React.FC<{ title: string; value: number; icon: React.ReactElement }> = ({ title, value, icon }) => (
    <div className="bg-white p-6 rounded-xl shadow-md flex items-center justify-between">
        <div>
            <p className="text-sm text-gray-500 font-medium">{title}</p>
            <p className="text-2xl font-bold text-gray-800">{value}</p>
        </div>
        <div className="bg-admin-accent/10 text-admin-accent p-3 rounded-full">
            {icon}
        </div>
    </div>
);

const RecentItemsList: React.FC<{ title: string; items: Item[] }> = ({ title, items }) => (
    <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-md font-bold text-gray-700 mb-4">{title}</h3>
        <ul className="space-y-3">
            {items.slice(0, 5).map(item => (
                <li key={item.id} className="text-sm text-gray-600 border-b border-gray-100 pb-2">
                    <span className="font-semibold text-gray-800">
                        {'title' in item ? item.title : 'name' in item ? item.name : 'author' in item ? item.author : 'Item'}
                    </span>
                    {'date' in item && <span className="text-xs text-gray-400 ml-2">{item.date}</span>}
                     {'createdAt' in item && <span className="text-xs text-gray-400 ml-2">{item.createdAt}</span>}
                </li>
            ))}
             {items.length === 0 && <p className="text-sm text-gray-400">Nenhum item encontrado.</p>}
        </ul>
    </div>
);


const ReportsView: React.FC = () => {
    const [stats, setStats] = useState({
        projects: 0,
        news: 0,
        testimonials: 0,
        crmContacts: 0,
        users: 0,
    });
    const [recentItems, setRecentItems] = useState({
        projects: [] as Project[],
        news: [] as NewsArticle[],
        testimonials: [] as Testimonial[],
    });

    useEffect(() => {
        setStats({
            projects: getProjects().length,
            news: getNews().length,
            testimonials: getTestimonials().length,
            crmContacts: getCrmContacts().length,
            users: getUsers().length,
        });

        setRecentItems({
            projects: getProjects().sort((a, b) => b.id - a.id),
            news: getNews().sort((a, b) => b.id - a.id),
            testimonials: getTestimonials().sort((a, b) => b.id - a.id),
        });
    }, []);

    return (
         <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Relatórios</h1>
            <p className="text-gray-500 mb-8">Uma visão geral do conteúdo e atividade do seu website.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <StatCard 
                    title="Total de Projetos" 
                    value={stats.projects} 
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path d="M5 3a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 5h10v10H5V5z" /><path d="M7 7h2v2H7V7zm4 0h2v2h-2V7zm-4 4h2v2H7v-2zm4 0h2v2h-2v-2z" /></svg>} 
                />
                <StatCard 
                    title="Total de Notícias" 
                    value={stats.news} 
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M2 5a2 2 0 012-2h8a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm3 1h6v2H5V6zm0 4h6v2H5v-2zm0 4h4v2H5v-2z" clipRule="evenodd" /></svg>}
                />
                <StatCard 
                    title="Total de Testemunhos" 
                    value={stats.testimonials} 
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>}
                />
                <StatCard 
                    title="Total de Contactos CRM" 
                    value={stats.crmContacts} 
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg>}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <RecentItemsList title="Projetos Recentes" items={recentItems.projects} />
                <RecentItemsList title="Notícias Recentes" items={recentItems.news} />
                <RecentItemsList title="Testemunhos Recentes" items={recentItems.testimonials} />
            </div>
        </div>
    );
};

export default ReportsView;
