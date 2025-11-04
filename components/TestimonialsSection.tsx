import React, { useEffect, useRef, useState } from 'react';
import { getTestimonials } from '../api';
import { Testimonial } from '../types';

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
    <div className="testimonial-card bg-remar-green p-8 rounded-lg shadow-lg text-white opacity-0 translate-y-4 transition-all duration-700 ease-out hover:-translate-y-2 flex flex-col">
        <blockquote className="border-l-4 border-remar-highlight pl-6 flex flex-col flex-grow">
            <p className="text-lg italic mb-4 flex-grow">"{testimonial.quote}"</p>
            <footer className="text-right">
                <p className="font-bold text-remar-highlight">{testimonial.author}</p>
                <p className="text-sm text-gray-200">{testimonial.role}</p>
            </footer>
        </blockquote>
    </div>
);


const TestimonialsSection: React.FC = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

    useEffect(() => {
        setTestimonials(getTestimonials());
    }, []);

    useEffect(() => {
        if (testimonials.length === 0) return;

        const section = sectionRef.current;
        if (!section) return;

        const cards = section.querySelectorAll('.testimonial-card');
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
    }, [testimonials]);

    return (
        <section id="testimonials" ref={sectionRef} className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-remar-green-dark font-lato">Testemunhos</h2>
                    <p className="text-gray-500 mt-2 max-w-2xl mx-auto">Vozes de quem vive e apoia a nossa causa.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map(testimonial => (
                        <TestimonialCard key={testimonial.id} testimonial={testimonial} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;