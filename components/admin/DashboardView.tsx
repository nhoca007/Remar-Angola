import React from 'react';
import { getNews, getProjects } from '../../api';

// FIX: Replaced JSX.Element with React.ReactElement to resolve namespace issue.
const StatCard: React.FC<{ title: string; value: string; change?: string; icon: React.ReactElement }> = ({ title, value, change, icon }) => (
    <div className="bg-white p-6 rounded-xl shadow-md flex items-center justify-between">
        <div>
            <p className="text-sm text-gray-500 font-medium">{title}</p>
            <p className="text-2xl font-bold text-gray-800">{value}</p>
            {change && <p className="text-xs text-green-500 flex items-center mt-1"><svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 17a.75.75 0 00.75-.75V5.612l2.97 2.97a.75.75 0 001.06-1.06l-4.25-4.25a.75.75 0 00-1.06 0L5.22 7.522a.75.75 0 001.06 1.06L9.25 5.612V16.25A.75.75 0 0010 17z" clipRule="evenodd" /></svg>{change}</p>}
        </div>
        <div className="bg-admin-accent/10 text-admin-accent p-3 rounded-full">
            {icon}
        </div>
    </div>
);

const ChartPlaceholder: React.FC<{ title: string, type: 'line' | 'bar' }> = ({ title, type }) => (
     <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-md font-bold text-gray-700 mb-4">{title}</h3>
        <div className="h-48 flex items-center justify-center bg-gray-50 rounded-lg">
            {type === 'line' ? 
                <svg className="w-full h-full text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 100 50">
                    <path d="M 5 45 Q 25 10, 45 25 T 85 20 L 95 10" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg> :
                <div className="flex items-end h-full w-full space-x-4 p-4">
                    <div className="w-1/6 bg-admin-accent/30 h-1/3 rounded-t-md"></div>
                    <div className="w-1/6 bg-admin-accent/30 h-2/3 rounded-t-md"></div>
                    <div className="w-1/6 bg-admin-accent/30 h-1/2 rounded-t-md"></div>
                    <div className="w-1/6 bg-admin-accent/30 h-3/4 rounded-t-md"></div>
                    <div className="w-1/6 bg-admin-accent/30 h-1/4 rounded-t-md"></div>
                    <div className="w-1/6 bg-admin-accent/30 h-2/5 rounded-t-md"></div>
                </div>
            }
        </div>
    </div>
);

const ActivityFeed: React.FC = () => {
    const activities = [
        { text: 'Notícia "Projeto Esperança" publicada por João S.', time: 'há 5 mins' },
        { text: 'Novo voluntário, Maria L., inscreveu-se.', time: 'há 2 horas' },
        { text: 'Projeto "Educação para Todos" foi atualizado.', time: 'há 5 horas' },
    ];
    return (
        <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-md font-bold text-gray-700 mb-4">Últimas Atividades</h3>
            <div className="space-y-4">
                {activities.map((act, index) => (
                    <div key={index} className="flex items-start">
                        <div className="bg-admin-accent text-white rounded-full h-8 w-8 flex items-center justify-center mr-4 flex-shrink-0">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                        </div>
                        <div>
                            <p className="text-sm text-gray-800">{act.text}</p>
                            <p className="text-xs text-gray-500 mt-1">{act.time}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};


const DashboardView: React.FC = () => {
    const totalNews = getNews().length;
    const totalProjects = getProjects().length;
    
    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard</h1>
            <p className="text-gray-500 mb-8">Bem-vindo ao painel de administração da Remar Angola.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                <StatCard 
                    title="Total Doações (Mês)" 
                    value="1.500.000 Kz" 
                    change="+12% vs Mês Anterior"
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01" /></svg>} 
                />
                <StatCard 
                    title="Novos Voluntários (Mês)" 
                    value="85"
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a3.001 3.001 0 015.688 0M12 12a3 3 0 100-6 3 3 0 000 6z" /></svg>} 
                />
                <StatCard 
                    title="Conteúdo Publicado" 
                    value={`${totalNews + totalProjects}`}
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>}
                />
            </div>
            
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                     <ChartPlaceholder title="Evolução Doações (Últimos 6 Meses)" type="line" />
                </div>
                 <ActivityFeed />
             </div>
             <div className="mt-6">
                <ChartPlaceholder title="Top Projetos com Doações" type="bar" />
             </div>

        </div>
    );
};

export default DashboardView;