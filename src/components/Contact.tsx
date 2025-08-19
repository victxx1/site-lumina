import React, { useState } from 'react';
import Section from './Section';
import { supabase } from '../supabaseClient';

const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: string; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const { error } = await supabase
      .from('cadastros')
      .insert([{
        nome: name,
        email: email,
        mensagem: message
      }]);

    if (error) {
      setSubmitStatus({ type: 'error', message: 'Erro ao enviar mensagem. Tente novamente.' });
      console.error('Erro ao enviar mensagem:', error.message);
    } else {
      setSubmitStatus({ type: 'success', message: 'Mensagem enviada com sucesso!' });
      setName('');
      setEmail('');
      setMessage('');
    }
    setIsSubmitting(false);
  };

  return (
    <Section id="contact" title="Entre em Contato" bgColor="bg-white" pb="pb-32">
      <div className="relative flex flex-col md:flex-row items-center justify-center gap-8 max-w-5xl mx-auto">
        <div className="w-full md:w-1/2 flex justify-center md:justify-start mr-auto">
          <img
            src="/assets/sol 1 .png"
            alt="Sol com ramo"
            className="absolute top-10 left-10 w-80 h-auto transform -translate-x-1/2 -translate-y-1/2"
          />
        </div>
        <div className="w-full md:w-1/2 max-w-lg flex flex-col h-full">
          <p className="text-lg text-gray-700 mb-8">
            Pronto para otimizar seu negócio com a Lumina AI? Preencha o formulário abaixo e entraremos em contato em breve.
          </p>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name" className="block text-luminaBlue text-sm font-bold mb-2">Nome Completo</label>
              <input
                type="text"
                id="name"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-luminaBrown"
                placeholder="Seu nome"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-luminaBlue text-sm font-bold mb-2">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-luminaBrown"
                placeholder="seu.email@exemplo.com"
                required
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-luminaBlue text-sm font-bold mb-2">Mensagem</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-luminaBrown"
                placeholder="Descreva sua necessidade..."
                required
              ></textarea>
            </div>
            <div className="text-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-black text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105"
              >
                {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
              </button>
            </div>
            {submitStatus && (
              <p className={`text-center ${submitStatus.type === 'success' ? 'text-green-500' : 'text-red-500'}`}>
                {submitStatus.message}
              </p>
            )}
          </form>
        </div>
      </div>
    </Section>
  );
};

export default Contact;
