import React, { useEffect, useRef, useState } from 'react';
import { getProjects } from '../api';
import { Project } from '../types';

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
    <div className="project-card bg-white rounded-lg shadow-lg overflow-hidden opacity-0 translate-y-4 transition-all duration-700 ease-out hover:-translate-y-2 flex flex-col">
        <img src={project.imageUrl} alt={project.title} className="w-full h-48 object-cover"/>
        <div className="p-6 flex flex-col flex-grow">
            <h3 className="text-xl font-bold text-remar-green-dark mb-2">{project.title}</h3>
            <p className="text-gray-600 text-sm flex-grow">{project.description}</p>
             <a href="#" className="text-remar-green hover:text-remar-green-dark font-semibold mt-4 inline-block self-start">Saber Mais &rarr;</a>
        </div>
    </div>
);


const ProjectsSection: React.FC = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const [projects, setProjects] = useState<Project[]>([]);

    useEffect(() => {
        setProjects(getProjects());
    }, []);


    useEffect(() => {
        if (projects.length === 0) return;
        
        const section = sectionRef.current;
        if (!section) return;

        const cards = section.querySelectorAll('.project-card');
        if (cards.length === 0) return;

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
                threshold: 0.1, // Anima quando 10% do card está visível
            }
        );

        cards.forEach((card, index) => {
            (card as HTMLElement).style.transitionDelay = `${index * 100}ms`;
            observer.observe(card);
        });

        // Limpa o observer quando o componente é desmontado
        return () => observer.disconnect();
    }, [projects]);

    return (
        <section id="projects" ref={sectionRef} className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-remar-green-dark font-lato">Nossos Projetos</h2>
                    <p className="text-gray-500 mt-2 max-w-2xl mx-auto">Conheça as nossas principais áreas de atuação em Angola e veja como o seu apoio faz a diferença.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map(project => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProjectsSection;