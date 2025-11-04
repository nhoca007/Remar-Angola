import React, { useState, useEffect } from 'react';
import { Project, NewsArticle, Testimonial, CrmContact, CrmContactStatus, User } from '../../types';

type Item = Project | NewsArticle | Testimonial | CrmContact | User;

interface ContentFormProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (itemData: Omit<Item, 'id'> | Item) => void;
    item: Item | null;
    itemType: 'project' | 'news' | 'testimonial' | 'crm' | 'user';
}

const getInitialState = (itemType: string, item: Item | null) => {
    if (item) return item;

    switch (itemType) {
        case 'project': return { title: '', description: '', imageUrl: '' };
        case 'news': return { title: '', date: '', excerpt: '', imageUrl: '' };
        case 'testimonial': return { quote: '', author: '', role: '' };
        case 'crm': return { name: '', email: '', message: '', status: 'Novo', createdAt: new Date().toISOString().split('T')[0] };
        case 'user': return { name: '', email: '', role: 'Editor' };
        default: return {};
    }
}

const ContentForm: React.FC<ContentFormProps> = ({ isOpen, onClose, onSubmit, item, itemType }) => {
    const [formData, setFormData] = useState<any>(getInitialState(itemType, item));

    useEffect(() => {
        setFormData(getInitialState(itemType, item));
    }, [item, itemType]);

    if (!isOpen) return null;

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({ ...prev, imageUrl: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    const formFields = Object.keys(formData).filter(key => key !== 'id' && key !== 'createdAt');
    const contactStatuses: CrmContactStatus[] = ['Novo', 'Contactado', 'Pendente', 'Resolvido'];
    const userRoles: User['role'][] = ['Admin', 'Editor'];

    const getTitle = () => {
        const action = item ? 'Editar' : 'Adicionar';
        switch (itemType) {
            case 'project': return `${action} Projeto`;
            case 'news': return `${action} Notícia`;
            case 'testimonial': return `${action} Testemunho`;
            case 'crm': return `${action} Contacto`;
            case 'user': return `${action} Utilizador`;
            default: return 'Formulário';
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
            <div className="bg-white p-6 md:p-8 rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">{getTitle()}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                    {formFields.map(field => {
                         const isTextArea = 
                            (itemType === 'project' && field === 'description') ||
                            (itemType === 'news' && field === 'excerpt') ||
                            (itemType === 'testimonial' && field === 'quote') ||
                            (itemType === 'crm' && field === 'message');

                         const isImageField = field === 'imageUrl' && (itemType === 'project' || itemType === 'news');
                         const isStatusField = itemType === 'crm' && field === 'status';
                         const isRoleField = itemType === 'user' && field === 'role';

                        return (
                            <div key={field}>
                                <label htmlFor={field} className="block text-sm font-medium text-gray-700 capitalize mb-1">{field.replace(/([A-Z])/g, ' $1')}</label>
                                {isTextArea ? (
                                     <textarea
                                        id={field}
                                        name={field}
                                        value={formData[field]}
                                        onChange={handleChange}
                                        rows={5}
                                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-admin-accent focus:border-admin-accent"
                                    />
                                ) : isImageField ? (
                                    <div className="border border-gray-300 rounded-lg p-4">
                                        <input
                                            type="text"
                                            id={field}
                                            name={field}
                                            placeholder="Cole um URL ou carregue um ficheiro"
                                            value={formData[field]}
                                            onChange={handleChange}
                                            className="block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-admin-accent focus:border-admin-accent"
                                        />
                                         <p className="text-center text-gray-500 text-sm my-2">ou</p>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleFileChange}
                                            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-admin-dark file:text-white hover:file:bg-opacity-90 cursor-pointer"
                                        />
                                        {formData.imageUrl && (
                                            <div className="mt-4">
                                                <p className="text-sm font-medium text-gray-600 mb-2">Pré-visualização:</p>
                                                <img src={formData.imageUrl} alt="Preview" className="h-40 w-auto rounded-lg object-cover border" />
                                            </div>
                                        )}
                                    </div>
                                ) : isStatusField ? (
                                    <select
                                        id={field}
                                        name={field}
                                        value={formData[field]}
                                        onChange={handleChange}
                                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-admin-accent focus:border-admin-accent bg-white"
                                    >
                                        {contactStatuses.map(status => (
                                            <option key={status} value={status}>{status}</option>
                                        ))}
                                    </select>
                                ) : isRoleField ? (
                                    <select
                                        id={field}
                                        name={field}
                                        value={formData[field]}
                                        onChange={handleChange}
                                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-admin-accent focus:border-admin-accent bg-white"
                                    >
                                        {userRoles.map(role => (
                                            <option key={role} value={role}>{role}</option>
                                        ))}
                                    </select>
                                ) : (
                                    <input
                                        type={field === 'date' ? 'date' : field === 'email' ? 'email' : 'text'}
                                        id={field}
                                        name={field}
                                        value={formData[field]}
                                        onChange={handleChange}
                                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-admin-accent focus:border-admin-accent"
                                    />
                                )}
                            </div>
                        )
                    })}
                     <div className="flex justify-end space-x-4 pt-6 border-t mt-8">
                        <button type="button" onClick={onClose} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-6 rounded-lg transition-colors">
                            Cancelar
                        </button>
                        <button type="submit" className="bg-admin-accent hover:bg-opacity-90 text-white font-bold py-2 px-6 rounded-lg transition-colors shadow-md">
                            Guardar Alterações
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ContentForm;