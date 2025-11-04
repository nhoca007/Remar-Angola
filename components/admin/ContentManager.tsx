import React, { useState, useEffect, useCallback } from 'react';
import ContentForm from './ContentForm';
import { Project, NewsArticle, Testimonial, CrmContact, User } from '../../types';

type Item = Project | NewsArticle | Testimonial | CrmContact | User;

interface ContentManagerProps {
    title: string;
    itemType: 'project' | 'news' | 'testimonial' | 'crm' | 'user';
    api: {
        get: () => Item[];
        add: (item: Omit<Item, 'id'>) => void;
        update: (item: Item) => void;
        delete: (id: number) => void;
    };
}

const PlusIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
    </svg>
);


const ContentManager: React.FC<ContentManagerProps> = ({ title, itemType, api }) => {
    const [items, setItems] = useState<Item[]>([]);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [currentItem, setCurrentItem] = useState<Item | null>(null);

    const loadItems = useCallback(() => {
        setItems(api.get());
    }, [api]);

    useEffect(() => {
        loadItems();
    }, [loadItems]);

    const handleAdd = () => {
        setCurrentItem(null);
        setIsFormOpen(true);
    };

    const handleEdit = (item: Item) => {
        setCurrentItem(item);
        setIsFormOpen(true);
    };

    const handleDelete = (id: number) => {
        if (window.confirm('Tem a certeza que quer apagar este item?')) {
            api.delete(id);
            loadItems();
        }
    };
    
    const handleFormSubmit = (itemData: Omit<Item, 'id'> | Item) => {
        if ('id' in itemData && itemData.id) {
            api.update(itemData as Item);
        } else {
            api.add(itemData);
        }
        loadItems();
        setIsFormOpen(false);
    };
    
    const getTableHeaders = (sampleItem?: Item) => {
        if (itemType === 'crm') {
            return ['name', 'email', 'status', 'createdAt'];
        }
        if (itemType === 'user') {
            return ['name', 'email', 'role'];
        }
        if (!sampleItem) return [];
        return Object.keys(sampleItem).filter(key => key !== 'id' && (key === 'title' || key ==='author' || key === 'imageUrl' || (key === 'description' && itemType === 'project')));
    };

    const headers = getTableHeaders(items[0]);

    return (
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg">
            <div className="flex flex-col md:flex-row justify-between md:items-center mb-6">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 md:mb-0">{title}</h1>
                <button onClick={handleAdd} className="flex items-center justify-center bg-admin-accent hover:bg-opacity-90 text-white font-bold py-2 px-4 rounded-lg transition-colors shadow-md">
                    <PlusIcon />
                    Adicionar Novo
                </button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left table-auto">
                    <thead>
                        <tr className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
                            {headers.map(header => <th key={header} className="py-3 px-6 text-left capitalize">{header === 'imageUrl' ? 'Imagem' : header.replace(/([A-Z])/g, ' $1')}</th>)}
                            <th className="py-3 px-6 text-center">Ações</th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-600 text-sm font-light">
                        {items.map(item => (
                            <tr key={item.id} className="border-b border-gray-200 hover:bg-gray-50">
                                {headers.map(header => (
                                    <td key={header} className="py-3 px-6 text-left whitespace-nowrap">
                                        {header === 'imageUrl' ? 
                                            <img src={item[header]} alt="preview" className="w-20 h-12 object-cover rounded-md"/> : 
                                            <span className="font-medium">{String(item[header]).substring(0, 50) + (String(item[header]).length > 50 ? '...' : '')}</span>
                                        }
                                    </td>
                                ))}
                                <td className="py-3 px-6 text-center">
                                    <div className="flex item-center justify-center space-x-4">
                                        <button onClick={() => handleEdit(item)} className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 flex items-center justify-center transition">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" /><path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" /></svg>
                                        </button>
                                        <button onClick={() => handleDelete(item.id)} className="w-8 h-8 rounded-full bg-red-100 text-red-600 hover:bg-red-200 flex items-center justify-center transition">
                                             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {isFormOpen && (
                <ContentForm 
                    isOpen={isFormOpen} 
                    onClose={() => setIsFormOpen(false)} 
                    onSubmit={handleFormSubmit}
                    item={currentItem}
                    itemType={itemType}
                />
            )}
        </div>
    );
};

export default ContentManager;