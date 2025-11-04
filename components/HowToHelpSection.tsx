
import React from 'react';

const DonateIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25-2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 3a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m-3 9h18" />
    </svg>
);

const VolunteerIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m-7.5-2.962A3.375 3.375 0 019 12.75l-1.536 1.536a3.375 3.375 0 00-4.771 4.772M6.312 6.312a3.375 3.375 0 014.771 0l1.536 1.536a3.375 3.375 0 004.772-4.771" />
    </svg>
);


const HowToHelpSection: React.FC = () => {
    return (
        <section id="help" className="py-16 md:py-24 bg-remar-green-dark text-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold font-lato">Como Ajudar</h2>
                    <p className="text-gray-300 mt-2 max-w-2xl mx-auto">A sua generosidade é a força motriz da nossa missão. Escolha como quer fazer parte desta mudança.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    <div className="bg-remar-green p-8 rounded-lg text-center flex flex-col items-center shadow-xl">
                        <DonateIcon className="w-16 h-16 text-remar-highlight mb-4"/>
                        <h3 className="text-2xl font-bold mb-2">Faça uma Doação</h3>
                        <p className="mb-6">O seu donativo, de qualquer valor, permite-nos continuar a fornecer alimento, abrigo e esperança.</p>
                        <a href="#" className="mt-auto bg-remar-highlight hover:bg-yellow-400 text-remar-green-dark font-bold py-2 px-6 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
                            Doar Agora
                        </a>
                    </div>
                    <div className="bg-remar-green p-8 rounded-lg text-center flex flex-col items-center shadow-xl">
                         <VolunteerIcon className="w-16 h-16 text-remar-highlight mb-4"/>
                        <h3 className="text-2xl font-bold mb-2">Seja Voluntário</h3>
                        <p className="mb-6">Doe o seu tempo e talento. Junte-se à nossa equipa de voluntários e viva uma experiência transformadora.</p>
                         <a href="#" className="mt-auto bg-remar-highlight hover:bg-yellow-400 text-remar-green-dark font-bold py-2 px-6 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
                            Inscreva-se
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowToHelpSection;