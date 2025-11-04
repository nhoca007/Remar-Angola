import React, { useRef, useEffect } from 'react';

const AboutSection: React.FC = () => {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const animatedElements = section.querySelectorAll('.animate-on-scroll');
        if (animatedElements.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.remove('opacity-0', 'translate-y-4');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.1,
            }
        );

        animatedElements.forEach((el) => {
            observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);


    return (
        <section id="about" ref={sectionRef} className="py-16 md:py-24 bg-remar-gray-light overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="order-2 md:order-1 animate-on-scroll opacity-0 translate-y-4 transition-all duration-1000 ease-out">
                        <h2 className="text-3xl md:text-4xl font-bold text-remar-green-dark mb-4 font-lato">Quem Somos</h2>
                        <div className="w-24 h-1 bg-remar-green mb-6"></div>
                        <p className="text-gray-600 mb-4">
                            A REMAR é uma Organização Não Governamental (ONG) sem fins lucrativos que luta desde 1982 contra a marginalização, a fome, a pobreza, a toxicodependência e o abandono familiar.
                        </p>
                        <p className="text-gray-600 mb-6">
                            Em Angola, estamos comprometidos em levar ajuda humanitária e desenvolver projetos sociais que promovem a reintegração social, a educação e o bem-estar das comunidades mais vulneráveis. Acreditamos na recuperação integral do indivíduo, oferecendo apoio físico, emocional e espiritual.
                        </p>
                        <a href="#" className="inline-block bg-remar-green hover:bg-remar-green-dark text-white font-bold py-2 px-6 rounded-full transition-colors">
                            Nossa História
                        </a>
                    </div>
                    <div className="order-1 md:order-2 animate-on-scroll opacity-0 translate-y-4 transition-all duration-1000 ease-out md:delay-200">
                        <img src="https://picsum.photos/seed/hope/600/400" alt="Equipa Remar Angola" className="rounded-lg shadow-2xl w-full h-auto object-cover" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;