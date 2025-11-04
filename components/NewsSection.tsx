import React, { useEffect, useRef, useState } from 'react';
import { getNews } from '../api';
import { NewsArticle } from '../types';

const NewsCard: React.FC<{ article: NewsArticle }> = ({ article }) => (
    <div className="news-card bg-white rounded-lg shadow-lg overflow-hidden flex flex-col opacity-0 translate-y-4 transition-all duration-700 ease-out hover:-translate-y-2">
        <img src={article.imageUrl} alt={article.title} className="w-full h-48 object-cover"/>
        <div className="p-6 flex flex-col flex-grow">
            <p className="text-sm text-gray-500 mb-1">{article.date}</p>
            <h3 className="text-xl font-bold text-remar-green-dark mb-2">{article.title}</h3>
            <p className="text-gray-600 text-sm flex-grow">{article.excerpt}</p>
            <a href="#" className="text-remar-green hover:text-remar-green-dark font-semibold mt-4 inline-block self-start">Ler Mais &rarr;</a>
        </div>
    </div>
);


const NewsSection: React.FC = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const [news, setNews] = useState<NewsArticle[]>([]);

    useEffect(() => {
        setNews(getNews());
    }, []);


    useEffect(() => {
        if(news.length === 0) return;

        const section = sectionRef.current;
        if (!section) return;

        const cards = section.querySelectorAll('.news-card');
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
                threshold: 0.1,
            }
        );

        cards.forEach((card, index) => {
            (card as HTMLElement).style.transitionDelay = `${index * 100}ms`;
            observer.observe(card);
        });

        return () => observer.disconnect();
    }, [news]);

    return (
        <section id="news" ref={sectionRef} className="py-16 md:py-24 bg-remar-gray-light">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-remar-green-dark font-lato">Notícias e Eventos</h2>
                    <p className="text-gray-500 mt-2 max-w-2xl mx-auto">Mantenha-se atualizado sobre as nossas atividades, campanhas e histórias de impacto.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {news.map(article => (
                        <NewsCard key={article.id} article={article} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default NewsSection;