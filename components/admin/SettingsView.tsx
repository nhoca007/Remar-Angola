import React, { useState, useEffect } from 'react';
import { getSiteSettings, updateSiteSettings } from '../../api';
import Logo from '../Logo';
import { SiteSettings, Partner, MenuItem, SubMenuItem, CooperationCountry } from '../../types';

const SettingsView: React.FC = () => {
    const [settings, setSettings] = useState<SiteSettings | null>(null);
    const [message, setMessage] = useState('');
    const [activeTab, setActiveTab] = useState('general');

    useEffect(() => {
        setSettings(getSiteSettings());
    }, []);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, fieldPath: string) => {
        const file = e.target.files?.[0];
        if (file && settings) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const newImage = reader.result as string;
                
                // Deep copy to avoid state mutation issues
                const newSettings = JSON.parse(JSON.stringify(settings));
                const keys = fieldPath.replace(/\[(\d+)\]/g, '.$1').split('.'); // Handles paths like 'partners.0.logoUrl'
                
                let current = newSettings;
                for (let i = 0; i < keys.length - 1; i++) {
                    current = current[keys[i]];
                }
                current[keys[keys.length - 1]] = newImage;
                
                setSettings(newSettings);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSettingsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        const keys = name.split('.');
        
        if (settings) {
            let newSettings = { ...settings };
            let currentLevel: any = newSettings;
            for (let i = 0; i < keys.length - 1; i++) {
                currentLevel = currentLevel[keys[i]];
            }
            currentLevel[keys[keys.length - 1]] = value;
            setSettings(newSettings);
        }
    };
    
    // --- Funções de Gestão de Listas (Parceiros, Menus, Países) ---
    const handleListChange = (listName: keyof SiteSettings, index: number, field: string, value: string, subIndex?: number) => {
        if (!settings) return;
        const list = settings[listName] as any[];
        const newList = [...list];

        if (subIndex !== undefined) { // Editing a sub-item (e.g., submenu)
            const subList = [...newList[index][field]];
            subList[subIndex] = { ...subList[subIndex], label: value }; // Assuming only label is editable for now
            newList[index] = { ...newList[index], [field]: subList };
        } else {
            newList[index] = { ...newList[index], [field]: value };
        }
        setSettings({ ...settings, [listName]: newList });
    };

    const addListItem = (listName: keyof SiteSettings, parentIndex?: number) => {
        if (!settings) return;
        let newItem: any;
        switch (listName) {
            case 'partners': newItem = { id: Date.now(), name: 'Novo Parceiro', logoUrl: 'https://via.placeholder.com/120x50' }; break;
            case 'navigation': newItem = { id: Date.now(), label: 'Novo Menu', href: '#', subMenu: [] }; break;
            case 'cooperation': // Special handling for cooperation countries
                const newCountry: CooperationCountry = { id: Date.now(), name: 'Novo País' };
                const newCoopSettings = { ...settings.cooperation, countries: [...settings.cooperation.countries, newCountry] };
                setSettings({ ...settings, cooperation: newCoopSettings });
                return;
            default: return;
        }

        if (parentIndex !== undefined && listName === 'navigation') {
            const newSubItem: SubMenuItem = { id: Date.now(), label: 'Novo Submenu', href: '#' };
            const nav = [...settings.navigation];
            nav[parentIndex].subMenu = [...(nav[parentIndex].subMenu || []), newSubItem];
            setSettings({ ...settings, navigation: nav });
        } else {
            const list = settings[listName] as any[];
            setSettings({ ...settings, [listName]: [...list, newItem] });
        }
    };
    
    const deleteListItem = (listName: keyof SiteSettings, index: number, subIndex?: number) => {
        if (!settings || !window.confirm('Tem a certeza que quer remover este item?')) return;
        
        if (listName === 'cooperation') { // Special handling
             const newCoopSettings = { ...settings.cooperation, countries: settings.cooperation.countries.filter((_, i) => i !== index) };
             setSettings({ ...settings, cooperation: newCoopSettings });
             return;
        }

        const list = settings[listName] as any[];
        let newList = [...list];

        if (subIndex !== undefined) {
             const subList = [...newList[index].subMenu];
             subList.splice(subIndex, 1);
             newList[index] = { ...newList[index], subMenu: subList };
        } else {
            newList.splice(index, 1);
        }
        setSettings({ ...settings, [listName]: newList });
    };

    // --- Funções de Save e Reset ---
    const handleSave = () => {
        if (settings) {
            updateSiteSettings(settings);
            setMessage('Definições atualizadas com sucesso!');
        } else {
            setMessage('Erro ao guardar as definições.');
        }
        setTimeout(() => setMessage(''), 3000);
    };

    const handleResetLogo = () => {
        if (window.confirm('Tem a certeza que quer repor o logótipo padrão?')) {
            if (!settings) return;
            const newSettings = { ...settings, logo: null };
            updateSiteSettings(newSettings);
            setSettings(newSettings);
            setMessage('Logótipo reposto para o padrão.');
            setTimeout(() => setMessage(''), 3000);
        }
    };
    
    const handleResetPartnerLogo = (index: number) => {
        if (!settings) return;
        const newPartners = [...settings.partners];
        newPartners[index].logoUrl = `https://via.placeholder.com/120x50/cccccc/1f1f1f?text=Parceiro+${index + 1}`;
        setSettings({ ...settings, partners: newPartners });
    };

    if (!settings) return <div>A carregar...</div>;

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-800">Definições do Site</h1>
                <p className="text-gray-500 mt-1">Gira as configurações globais do seu website.</p>
              </div>
               <button onClick={handleSave} className="bg-admin-accent hover:bg-opacity-90 text-white font-bold py-3 px-8 rounded-lg transition-colors shadow-md">
                    Guardar Alterações
                </button>
            </div>
             {message && <p className="mb-4 text-sm font-semibold text-green-600 bg-green-100 p-3 rounded-lg">{message}</p>}


            {/* Gestão do Logótipo */}
            <Section title="Identidade Visual">
                <h3 className="text-lg font-semibold text-gray-700 mb-2">Logótipo do Site</h3>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div>
                        <div className="p-6 border border-gray-200 rounded-lg flex items-center justify-center bg-gray-50 min-h-[120px]">
                            {settings.logo ? <img src={settings.logo} alt="Logótipo atual" className="max-h-24" /> : <Logo className="h-20" />}
                        </div>
                    </div>
                    <div>
                         <p className="text-sm text-gray-500 mb-4">Carregue uma nova imagem (PNG ou SVG).</p>
                         <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, 'logo')} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-admin-dark file:text-white hover:file:bg-opacity-90 cursor-pointer" />
                         <button onClick={handleResetLogo} className="mt-4 text-sm text-gray-600 hover:text-red-600">Repor Padrão</button>
                    </div>
                </div>
            </Section>

            {/* Gestão da Página Inicial */}
            <Section title="Página Inicial (Herói)">
                <div className="grid md:grid-cols-2 gap-6">
                    <InputField label="Título Principal" name="hero.title" value={settings.hero.title} onChange={handleSettingsChange} />
                    <InputField label="Texto do Botão" name="hero.buttonText" value={settings.hero.buttonText} onChange={handleSettingsChange} />
                    <TextAreaField label="Subtítulo" name="hero.subtitle" value={settings.hero.subtitle} onChange={handleSettingsChange} />
                    <div>
                         <label className="block text-sm font-medium text-gray-700 mb-1">Imagem de Fundo</label>
                         <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, 'hero.backgroundImageUrl')} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-admin-dark file:text-white hover:file:bg-opacity-90 cursor-pointer" />
                         {settings.hero.backgroundImageUrl && <img src={settings.hero.backgroundImageUrl} alt="Preview" className="h-24 mt-4 rounded-lg object-cover" />}
                    </div>
                </div>
            </Section>

             {/* Gestão da Navegação */}
             <Section title="Gestor de Menus">
                 <div className="space-y-4">
                     {settings.navigation.map((menuItem, index) => (
                         <div key={menuItem.id} className="p-4 bg-gray-50 rounded-lg border">
                            <div className="flex items-center gap-4">
                                <InputField placeholder="Nome do Menu" value={menuItem.label} onChange={e => handleListChange('navigation', index, 'label', e.target.value)} />
                                <InputField placeholder="Link (ex: #about)" value={menuItem.href || ''} onChange={e => handleListChange('navigation', index, 'href', e.target.value)} />
                                <DeleteButton onClick={() => deleteListItem('navigation', index)} />
                            </div>
                            {/* Submenus */}
                            <div className="pl-8 mt-4 space-y-2">
                                {menuItem.subMenu?.map((subItem, subIndex) => (
                                     <div key={subItem.id} className="flex items-center gap-4">
                                         <InputField placeholder="Nome do Submenu" value={subItem.label} onChange={e => handleListChange('navigation', index, 'subMenu', e.target.value, subIndex)} />
                                         <InputField placeholder="Link" value={subItem.href} onChange={() => {}} />
                                         <DeleteButton onClick={() => deleteListItem('navigation', index, subIndex)} />
                                     </div>
                                ))}
                                <button onClick={() => addListItem('navigation', index)} className="text-sm text-admin-accent font-semibold">+ Adicionar Submenu</button>
                            </div>
                         </div>
                     ))}
                      <button onClick={() => addListItem('navigation')} className="bg-admin-dark hover:bg-opacity-90 text-white font-bold py-2 px-4 rounded-lg text-sm">Adicionar Menu Principal</button>
                 </div>
             </Section>

            {/* Gestão Cooperação Internacional */}
            <Section title="Secção 'Cooperação Internacional'">
                 <div className="grid md:grid-cols-2 gap-6 mb-6">
                     <InputField label="Título" name="cooperation.title" value={settings.cooperation.title} onChange={handleSettingsChange} />
                     <InputField label="Subtítulo" name="cooperation.subtitle" value={settings.cooperation.subtitle} onChange={handleSettingsChange} />
                 </div>
                 <h4 className="text-md font-semibold text-gray-700 mb-2">Países</h4>
                 <div className="space-y-2">
                     {settings.cooperation.countries.map((country, index) => (
                        <div key={country.id} className="flex items-center gap-4 p-2 bg-gray-50 rounded">
                           <InputField placeholder="Nome do País" value={country.name} onChange={e => handleListChange('cooperation', index, 'name', e.target.value)} />
                           <DeleteButton onClick={() => deleteListItem('cooperation', index)} />
                        </div>
                     ))}
                 </div>
                 <button onClick={() => addListItem('cooperation')} className="mt-4 bg-admin-dark hover:bg-opacity-90 text-white font-bold py-2 px-4 rounded-lg text-sm">Adicionar País</button>
            </Section>


            {/* Informações do Rodapé */}
            <Section title="Conteúdo do Rodapé">
                <div className="space-y-6">
                     {/* Gestão de Parceiros */}
                    <div className="p-4 border rounded-lg">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold text-gray-700">Gestão de Parceiros</h3>
                            <button onClick={() => addListItem('partners')} className="bg-admin-dark hover:bg-opacity-90 text-white font-bold py-2 px-4 rounded-lg text-sm">Adicionar Parceiro</button>
                        </div>
                        <div className="space-y-4">
                            {settings.partners.map((partner, index) => (
                                <div key={partner.id} className="p-3 bg-gray-50 rounded-lg grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                                    <div className="md:col-span-3 flex justify-center">
                                        <img src={partner.logoUrl} alt={partner.name} className="h-12 w-24 object-contain bg-white border rounded" />
                                    </div>
                                    <div className="md:col-span-4">
                                        <InputField placeholder="Nome do Parceiro" value={partner.name} onChange={(e) => handleListChange('partners', index, 'name', e.target.value)} />
                                    </div>
                                    <div className="md:col-span-4">
                                        <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, `partners.${index}.logoUrl`)} className="block w-full text-sm text-gray-500 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-gray-200 file:text-gray-700 hover:file:bg-gray-300 cursor-pointer" />
                                        <button type="button" onClick={() => handleResetPartnerLogo(index)} className="text-xs text-red-500 hover:text-red-700 mt-1">Repor imagem padrão</button>
                                    </div>
                                    <div className="md:col-span-1 flex justify-end">
                                        <DeleteButton onClick={() => deleteListItem('partners', index)} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </Section>
        </div>
    );
};

// --- Componentes Auxiliares ---
const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-4">{title}</h2>
        {children}
    </div>
);
const InputField = ({ label, name, value, onChange, type = 'text', placeholder = '' }: { label?: string, name?: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, type?: string, placeholder?: string }) => (
    <div className="flex-grow">
        {label && <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
        <input type={type} name={name} value={value} onChange={onChange} placeholder={placeholder} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-remar-green focus:border-remar-green"/>
    </div>
);
const TextAreaField = ({ label, name, value, onChange }: { label: string, name: string, value: string, onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void }) => (
    <div className="md:col-span-2">
        <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        <textarea name={name} value={value} onChange={onChange} rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-remar-green focus:border-remar-green"/>
    </div>
);
const DeleteButton: React.FC<{ onClick: () => void }> = ({ onClick }) => (
     <button onClick={onClick} className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full self-center flex-shrink-0">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
    </button>
);


export default SettingsView;