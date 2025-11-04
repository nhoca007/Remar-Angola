
import React, { useState } from 'react';
import { addCrmContact } from '../api';

const ContactSection: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prevState => ({ ...prevState, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        addCrmContact({
            ...formData,
            status: 'Novo',
            createdAt: new Date().toISOString().split('T')[0]
        });

        console.log('Form data submitted:', formData);
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setSubmitted(false), 5000);
    };

    return (
        <section id="contact" className="py-16 md:py-24 bg-remar-gray-light">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-remar-green-dark font-lato">Fale Connosco</h2>
                    <p className="text-gray-500 mt-2 max-w-2xl mx-auto">Tem alguma dúvida ou sugestão? Quer saber mais sobre o nosso trabalho? Entre em contacto.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-12">
                    <div>
                        <h3 className="text-2xl font-bold text-remar-green-dark mb-4">Informações de Contacto</h3>
                        <p className="text-gray-600 mb-2"><strong className="text-remar-green-dark">Endereço:</strong> Rua da Esperança, 123, Luanda, Angola</p>
                        <p className="text-gray-600 mb-2"><strong className="text-remar-green-dark">Telefone:</strong> +244 9XX XXX XXX</p>
                        <p className="text-gray-600 mb-6"><strong className="text-remar-green-dark">Email:</strong> geral@remar.ao</p>
                        <h4 className="text-xl font-bold text-remar-green-dark mt-8 mb-4">Horário de Atendimento</h4>
                        <p className="text-gray-600">Segunda a Sexta: 09:00 - 17:00</p>
                    </div>
                    <div>
                        {submitted ? (
                            <div className="bg-remar-green text-white p-6 rounded-lg text-center">
                                <h3 className="text-xl font-bold">Obrigado!</h3>
                                <p>A sua mensagem foi enviada com sucesso. Entraremos em contacto em breve.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label htmlFor="name" className="sr-only">Nome</label>
                                    <input type="text" name="name" id="name" required placeholder="O seu nome" value={formData.name} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-remar-green focus:border-remar-green"/>
                                </div>
                                <div>
                                    <label htmlFor="email" className="sr-only">Email</label>
                                    <input type="email" name="email" id="email" required placeholder="O seu email" value={formData.email} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-remar-green focus:border-remar-green"/>
                                </div>
                                <div>
                                    <label htmlFor="message" className="sr-only">Mensagem</label>
                                    <textarea name="message" id="message" rows={5} required placeholder="A sua mensagem" value={formData.message} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-remar-green focus:border-remar-green"></textarea>
                                </div>
                                <div>
                                    <button type="submit" className="w-full bg-remar-green hover:bg-remar-green-dark text-white font-bold py-3 px-6 rounded-md transition-colors">
                                        Enviar Mensagem
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
