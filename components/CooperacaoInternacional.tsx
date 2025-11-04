
import React, { useState, useEffect } from 'react';
import { getSiteSettings } from '../api';
import { CooperationSettings } from '../types';

// Ícone de avião de papel para representar a cooperação internacional.
const PaperPlaneIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
        <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
    </svg>
);

const CooperacaoInternacional: React.FC = () => {
    const [settings, setSettings] = useState<CooperationSettings | null>(null);

    useEffect(() => {
        const siteSettings = getSiteSettings();
        setSettings(siteSettings.cooperation);
    }, []);

    if (!settings) {
        return <section className="bg-white py-16"><div className="container mx-auto text-center">A carregar...</div></section>;
    }

    return (
        <section className="bg-white py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                {/* Bloco de cabeçalho verde com o título e a descrição da secção. */}
                <div className="bg-remar-coop-green text-white p-6 rounded-lg mb-12">
                    <p className="text-sm font-semibold tracking-wider">{settings.title}</p>
                    <h2 className="text-3xl font-bold mt-2">{settings.subtitle}</h2>
                </div>

                {/* Grelha responsiva que exibe a lista de países. */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
                    {settings.countries.map((country) => (
                        <div key={country.id} className="flex items-center gap-3">
                            <div className="bg-remar-coop-green p-2 rounded-md flex-shrink-0">
                                <PaperPlaneIcon className="w-5 h-5 text-white transform -rotate-45" />
                            </div>
                            <span className="text-gray-900 text-lg font-semibold">{country.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CooperacaoInternacional;