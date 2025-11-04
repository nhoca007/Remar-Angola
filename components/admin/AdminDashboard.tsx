import React, { useState } from 'react';
import ContentManager from './ContentManager';
import Sidebar from './Sidebar';
import DashboardView from './DashboardView';
import SettingsView from './SettingsView';
import ReportsView from './ReportsView';
import { 
    getProjects, addProject, updateProject, deleteProject,
    getNews, addNews, updateNews, deleteNews,
    getTestimonials, addTestimonial, updateTestimonial, deleteTestimonial,
    getCrmContacts, addCrmContact, updateCrmContact, deleteCrmContact,
    getUsers, addUser, updateUser, deleteUser
} from '../../api';
import Logo from '../Logo';

interface AdminDashboardProps {
    onLogout: () => void;
}

type ViewType = 'dashboard' | 'projects' | 'news' | 'testimonials' | 'users' | 'crm' | 'reports' | 'settings' | 'pages';

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
    const [activeView, setActiveView] = useState<ViewType>('dashboard');
    
    const projectApi = { get: getProjects, add: addProject, update: updateProject, delete: deleteProject };
    const newsApi = { get: getNews, add: addNews, update: updateNews, delete: deleteNews };
    const testimonialApi = { get: getTestimonials, add: addTestimonial, update: updateTestimonial, delete: deleteTestimonial };
    const crmApi = { get: getCrmContacts, add: addCrmContact, update: updateCrmContact, delete: deleteCrmContact };
    const userApi = { get: getUsers, add: addUser, update: updateUser, delete: deleteUser };


    const renderContent = () => {
        switch (activeView) {
            case 'dashboard':
                return <DashboardView />;
            case 'projects':
                return <ContentManager title="Gestão de Projetos" itemType="project" api={projectApi} />;
            case 'news':
                return <ContentManager title="Gestão de Notícias" itemType="news" api={newsApi} />;
            case 'testimonials':
                 return <ContentManager title="Gestão de Testemunhos" itemType="testimonial" api={testimonialApi} />;
            case 'users':
                return <ContentManager title="Gestão de Utilizadores" itemType="user" api={userApi} />;
            case 'crm':
                 return <ContentManager title="Gestão de Contactos (CRM)" itemType="crm" api={crmApi} />;
            case 'reports':
                return <ReportsView />;
            case 'settings':
                return <SettingsView />;
            default:
                return <div className="p-8 bg-white rounded-lg shadow-md"><h2 className="text-2xl font-bold text-gray-700">Secção em Construção</h2><p className="text-gray-500 mt-2">Esta funcionalidade estará disponível em breve.</p></div>;
        }
    };

    return (
        <div className="flex min-h-screen bg-admin-bg-light font-roboto">
            <Sidebar activeView={activeView} setActiveView={setActiveView} onLogout={onLogout} />
            <div className="flex-1 flex flex-col">
                 <header className="bg-white shadow-sm p-4 flex justify-between items-center md:hidden">
                    <div className="flex items-center">
                        <Logo className="h-8" />
                        <span className="ml-2 font-bold text-admin-dark text-lg">ADMIN</span>
                    </div>
                    <button onClick={onLogout} className="text-gray-600 hover:text-admin-dark">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                    </button>
                </header>
                <main className="flex-1 p-6 md:p-10">
                    {renderContent()}
                </main>
            </div>
        </div>
    );
};

export default AdminDashboard;