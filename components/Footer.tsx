import React, { useState, useEffect } from 'react';
import Logo from './Logo';
import { getSiteSettings } from '../api';
import { SiteSettings } from '../types';

// --- Ícones de Redes Sociais ---
const FacebookIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg fill="currentColor" viewBox="0 0 24 24" className={className}><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-1.5c-.83 0-1.5.67-1.5 1.5V12h3l-.5 3h-2.5v6.8c4.56-.93 8-4.96 8-9.8z"></path></svg>
);

const InstagramIcon: React.FC<{ className?: string }> = ({ className }) => (
     <svg fill="currentColor" viewBox="0 0 24 24" className={className}><path d="M12 2C8.7 2 8.33 2.02 7.87 2.05c-1.87.12-3.23 1.48-3.35 3.35C4.5 5.87 4.48 6.3 4.48 7.5c0 1.2.02 1.63.05 2.09.12 1.87 1.48 3.23 3.35 3.35.46.03.9.05 2.12.05s1.66-.02 2.12-.05c1.87-.12 3.23-1.48 3.35-3.35.03-.46.05-.9.05-2.09s-.02-1.63-.05-2.09c-.12-1.87-1.48-3.23-3.35-3.35C15.7 2.02 15.3 2 12 2zm0 1.8c3.2 0 3.58.01 4.85.07 1.44.09 2.2.85 2.29 2.29.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.09 1.44-.85 2.2-2.29 2.29-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.44-.09-2.2-.85-2.29-2.29-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.09-1.44.85-2.2,2.29-2.29C8.42 3.81 8.8 3.8 12 3.8zM12 7.3c-2.59 0-4.7 2.11-4.7 4.7s2.11 4.7 4.7 4.7 4.7-2.11 4.7-4.7-2.11-4.7-4.7-4.7zm0 7.6c-1.6 0-2.9-1.3-2.9-2.9s1.3-2.9 2.9-2.9 2.9 1.3 2.9 2.9-1.3 2.9-2.9 2.9zm6.3-8c-.72 0-1.3.58-1.3 1.3s.58 1.3 1.3 1.3 1.3-.58 1.3-1.3-.58-1.3-1.3-1.3z"></path></svg>
);

const YouTubeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg fill="currentColor" viewBox="0 0 24 24" className={className}><path d="M21.58 7.19c-.23-.86-.9-1.52-1.76-1.75C18.25 5 12 5 12 5s-6.25 0-7.82.44c-.86.23-1.52.9-1.76 1.75C2 8.75 2 12 2 12s0 3.25.42 4.81c.23.86.9 1.52 1.76 1.75C5.75 19 12 19 12 19s6.25 0 7.82-.44c.86-.23 1.52-.9 1.76-1.75C22 15.25 22 12 22 12s0-3.25-.42-4.81zM9.75 15.5v-7l6 3.5-6 3.5z"></path></svg>
);

interface FooterProps {
    onNavigateToAdmin: () => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigateToAdmin }) => {
    const [email, setEmail] = useState('');
    const [settings, setSettings] = useState<SiteSettings | null>(null);

    useEffect(() => {
        setSettings(getSiteSettings());
    }, []);

    const handleNewsletterSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            alert('Obrigado por subscrever!');
            setEmail('');
        }
    };
    
    const footerLinks = [
        { href: '#about', label: 'Quem Somos' },
        { href: '#projects', label: 'Projetos' },
        { href: '#news', label: 'Notícias' },
        { href: '#help', label: 'Como Ajudar' },
        { href: '#contact', label: 'Contactos' },
    ];


    if (!settings) {
        return <footer className="bg-footer-dark text-center py-20">A carregar...</footer>;
    }
    
    const { 
        footerSlogan, 
        footerContactInfo, 
        footerSocialLinks,
        footerPartnersTitle,
        partners,
        footerNewsletterTitle,
        footerNewsletterText,
        footerLinksTitle,
        footerSupportTitle,
        footerSupportText
    } = settings;

    return (
        <footer className="bg-footer-dark text-footer-text font-roboto">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                
                {/* 1. Secção de Parceiros (Topo) */}
                <div className="text-center mb-12">
                    <h3 className="text-lg font-bold uppercase tracking-wider text-footer-link mb-6">{footerPartnersTitle}</h3>
                    <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
                        {partners.map((partner) => (
                             <img 
                                key={partner.id} 
                                src={partner.logoUrl}
                                alt={`Logótipo do Parceiro ${partner.name}`} 
                                className="h-10 opacity-70 hover:opacity-100 transition-opacity"
                             />
                        ))}
                    </div>
                </div>

                {/* 2. Secção de Newsletter (Meio) */}
                <div className="bg-black bg-opacity-20 py-8 px-4 rounded-lg text-center mb-12">
                     <h3 className="text-xl font-bold text-footer-link mb-4">{footerNewsletterTitle}</h3>
                     <p className="text-sm text-footer-text mb-6 max-w-md mx-auto">{footerNewsletterText}</p>
                     <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto">
                        <input 
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Digite o seu e-mail"
                            required
                            className="w-full sm:w-auto flex-grow px-4 py-2 bg-gray-800 border border-gray-600 text-white rounded-md focus:ring-remar-green focus:border-remar-green transition-colors"
                            aria-label="Email para newsletter"
                        />
                        <button type="submit" className="w-full sm:w-auto bg-footer-hover-green hover:bg-green-600 text-white font-bold py-2 px-6 rounded-md transition-colors">
                            Subscrever
                        </button>
                     </form>
                </div>

                {/* Linha Divisória */}
                <hr className="border-t border-gray-700 mb-12" />

                {/* 3. Colunas Originais do Footer (Base) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center md:text-left">
                    {/* Coluna 1: Logo e Social */}
                    <div className="flex flex-col items-center md:items-start">
                        <Logo variant="white" className="h-12 mb-2" />
                        <p className="mt-2 text-sm max-w-xs">{footerSlogan}</p>
                        <div className="flex space-x-4 mt-4">
                            <a href={footerSocialLinks.facebook} aria-label="Facebook da Remar" className="text-footer-link hover:text-footer-hover-green transition-colors"><FacebookIcon className="h-6 w-6"/></a>
                            <a href={footerSocialLinks.instagram} aria-label="Instagram da Remar" className="text-footer-link hover:text-footer-hover-green transition-colors"><InstagramIcon className="h-6 w-6"/></a>
                            <a href={footerSocialLinks.youtube} aria-label="YouTube da Remar" className="text-footer-link hover:text-footer-hover-green transition-colors"><YouTubeIcon className="h-6 w-6"/></a>
                        </div>
                    </div>
                    {/* Coluna 2: Links Rápidos */}
                    <div>
                        <h4 className="font-bold uppercase tracking-wider text-footer-link">{footerLinksTitle}</h4>
                        <ul className="mt-4 space-y-2">
                            {footerLinks.map(link => (
                                <li key={link.label}>
                                    <a href={link.href} className="text-sm text-footer-link hover:text-footer-hover-green transition-colors">{link.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    {/* Coluna 3: Contactos */}
                    <div>
                        <h4 className="font-bold uppercase tracking-wider text-footer-link">CONTACTOS</h4>
                         <ul className="mt-4 space-y-2 text-sm">
                            <li>{footerContactInfo.address}</li>
                            <li>{footerContactInfo.email}</li>
                            <li>{footerContactInfo.phone}</li>
                         </ul>
                    </div>
                    {/* Coluna 4: Apoie a Causa */}
                    <div>
                        <h4 className="font-bold uppercase tracking-wider text-footer-link">{footerSupportTitle}</h4>
                         <p className="mt-4 text-sm mb-4">{footerSupportText}</p>
                         <a href="#help" className="inline-block bg-remar-highlight hover:bg-yellow-400 text-remar-green-dark font-bold py-2 px-4 rounded-full shadow-lg transition-transform transform hover:scale-105 text-sm">
                            Doar Agora
                        </a>
                    </div>
                </div>
            </div>
            
            {/* Copyright e Links Finais */}
             <div className="bg-black bg-opacity-30 py-4">
                 <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-footer-text">
                    <p>&copy; {new Date().getFullYear()} Remar Angola. Todos os direitos reservados.</p>
                    <p className="mt-1 space-x-2">
                        <a href="#" className="hover:text-footer-hover-green transition-colors">Política de Privacidade</a>
                        <span>|</span>
                        <a href="#" className="hover:text-footer-hover-green transition-colors">Termos de Uso</a>
                        <span>|</span>
                        <a href="#" onClick={(e) => { e.preventDefault(); onNavigateToAdmin(); }} className="hover:text-footer-hover-green transition-colors">Administração</a>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;