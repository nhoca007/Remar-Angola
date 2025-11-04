import React from 'react';
import Logo from '../Logo';

type ViewType = 'dashboard' | 'projects' | 'news' | 'testimonials' | 'users' | 'crm' | 'reports' | 'settings' | 'pages';

interface SidebarProps {
    activeView: ViewType;
    setActiveView: (view: ViewType) => void;
    onLogout: () => void;
}

const NavLink: React.FC<{
    icon: React.ReactElement;
    label: string;
    view: ViewType;
    active: boolean;
    onClick: () => void;
    disabled?: boolean;
}> = ({ icon, label, active, onClick, disabled }) => (
    <button
        onClick={onClick}
        disabled={disabled}
        className={`flex items-center w-full text-left px-4 py-3 text-sm rounded-lg transition-colors ${
      active
        ? 'bg-admin-accent text-white font-bold shadow-md'
        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
    } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
        <span className="mr-3">{icon}</span>
        {label}
    </button>
);

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView, onLogout }) => {
    
    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" /></svg> },
        { id: 'pages', label: 'Páginas', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4 2a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V4a2 2 0 00-2-2H4zm10 2H6v2h8V4zM6 8v2h8V8H6zm0 4v2h5v-2H6z" clipRule="evenodd" /></svg>, disabled: true },
    ];
    
    const contentItems = [
        { id: 'projects', label: 'Projetos', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M5 3a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 5h10v10H5V5z" /><path d="M7 7h2v2H7V7zm4 0h2v2h-2V7zm-4 4h2v2H7v-2zm4 0h2v2h-2v-2z" /></svg> },
        { id: 'news', label: 'Notícias', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M2 5a2 2 0 012-2h8a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm3 1h6v2H5V6zm0 4h6v2H5v-2zm0 4h4v2H5v-2z" clipRule="evenodd" /></svg> },
        { id: 'testimonials', label: 'Testemunhos', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg> },
    ];
    
    const otherItems = [
       { id: 'users', label: 'Utilizadores', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>},
       { id: 'crm', label: 'CRM', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg>},
       { id: 'reports', label: 'Relatórios', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" /></svg>},
       { id: 'settings', label: 'Definições', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.532 1.532 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.532 1.532 0 01-.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" /></svg> },
    ];


    return (
        <aside className="w-64 bg-admin-dark text-white p-4 flex-col justify-between hidden md:flex">
           <div>
                <div className="px-2 mb-10 text-center">
                    <Logo variant="white" className="h-16 mx-auto" />
                    <p className="text-xs text-gray-400 tracking-widest mt-2">ADMIN</p>
                </div>
                
                <nav className="space-y-2">
                    {menuItems.map(item => (
                        <NavLink key={item.id} icon={item.icon} label={item.label} view={item.id as ViewType} active={activeView === item.id} onClick={() => setActiveView(item.id as ViewType)} disabled={item.disabled}/>
                    ))}
                    
                    <p className="px-4 pt-4 pb-2 text-xs font-semibold text-gray-500 uppercase">Conteúdo</p>
                     {contentItems.map(item => (
                        <NavLink key={item.id} icon={item.icon} label={item.label} view={item.id as ViewType} active={activeView === item.id} onClick={() => setActiveView(item.id as ViewType)} />
                    ))}
                    
                     <p className="px-4 pt-4 pb-2 text-xs font-semibold text-gray-500 uppercase">Gestão</p>
                     {otherItems.map(item => (
                        // FIX: Removed `disabled` prop as it doesn't exist on items in `otherItems`, causing a type error.
                        <NavLink key={item.id} icon={item.icon} label={item.label} view={item.id as ViewType} active={activeView === item.id} onClick={() => setActiveView(item.id as ViewType)} />
                    ))}
                </nav>
            </div>
            
            <div>
                 <button onClick={onLogout} className="flex items-center w-full text-left px-4 py-3 text-sm rounded-lg transition-colors text-gray-300 hover:bg-gray-700 hover:text-white">
                     <span className="mr-3"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" /></svg></span>
                    Sair
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;