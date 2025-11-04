import React, { useState, useEffect } from 'react';
import Logo from './Logo';
import { getSiteSettings } from '../api';
import { MenuItem } from '../types';

const MenuIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
    </svg>
);

const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const ChevronDownIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);

const Navbar: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [openMobileSubMenu, setOpenMobileSubMenu] = useState<number | null>(null);
    const [navItems, setNavItems] = useState<MenuItem[]>([]);

    useEffect(() => {
        const settings = getSiteSettings();
        setNavItems(settings.navigation);
    }, []);

    return (
        <header className="bg-white shadow-md sticky top-0 z-50 font-lato">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex-shrink-0">
                        <a href="#">
                            <Logo className="h-12" />
                        </a>
                    </div>
                    
                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center space-x-1">
                        {navItems.map((item) =>
                            item.subMenu && item.subMenu.length > 0 ? (
                                <div key={item.id} className="relative group">
                                    <button className="flex items-center text-gray-800 hover:text-remar-coop-green px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                        <span>{item.label}</span>
                                        <ChevronDownIcon className="w-4 h-4 ml-1" />
                                    </button>
                                    <div className="absolute z-10 -left-4 mt-1 w-64 bg-white rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 invisible group-hover:visible">
                                        <div className="py-1">
                                            {item.subMenu.map((subItem) => (
                                                <a key={subItem.id} href={subItem.href} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-remar-coop-green">
                                                    {subItem.label}
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <a key={item.id} href={item.href} className="text-gray-800 hover:text-remar-coop-green px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                    {item.label}
                                </a>
                            )
                        )}
                    </nav>

                    <div className="hidden lg:block">
                        <a href="#help" className="bg-remar-highlight hover:bg-yellow-400 text-remar-green-dark font-bold py-2 px-4 rounded-full shadow-lg transition-transform transform hover:scale-105">
                            Doar Agora
                        </a>
                    </div>
                    
                    {/* Mobile Menu Button */}
                    <div className="flex lg:hidden">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-remar-coop-green focus:outline-none">
                            <span className="sr-only">Abrir menu</span>
                            {isMenuOpen ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="lg:hidden absolute top-20 left-0 w-full bg-white shadow-lg z-40 max-h-[calc(100vh-80px)] overflow-y-auto">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navItems.map((item) =>
                            item.subMenu && item.subMenu.length > 0 ? (
                                <div key={item.id}>
                                    <button 
                                        onClick={() => setOpenMobileSubMenu(openMobileSubMenu === item.id ? null : item.id)}
                                        className="w-full flex justify-between items-center text-gray-800 hover:bg-gray-100 hover:text-remar-coop-green block px-3 py-2 rounded-md text-base font-medium"
                                    >
                                        <span>{item.label}</span>
                                        <ChevronDownIcon className={`w-5 h-5 transition-transform ${openMobileSubMenu === item.id ? 'rotate-180' : ''}`} />
                                    </button>
                                    {openMobileSubMenu === item.id && (
                                        <div className="pl-4 mt-1 space-y-1">
                                            {item.subMenu.map((subItem) => (
                                                <a
                                                    key={subItem.id}
                                                    href={subItem.href}
                                                    onClick={() => setIsMenuOpen(false)}
                                                    className="block px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-remar-coop-green"
                                                >
                                                    {subItem.label}
                                                </a>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <a
                                    key={item.id}
                                    href={item.href}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="text-gray-800 hover:bg-gray-100 hover:text-remar-coop-green block px-3 py-2 rounded-md text-base font-medium"
                                >
                                    {item.label}
                                </a>
                            )
                        )}
                    </div>
                    <div className="pt-4 pb-4 border-t border-gray-200">
                        <div className="px-5">
                             <a href="#help" onClick={() => setIsMenuOpen(false)} className="w-full text-center block bg-remar-highlight hover:bg-yellow-400 text-remar-green-dark font-bold py-2 px-4 rounded-full shadow-lg">
                                Doar Agora
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;