// src/components/Faq.tsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDownIcon } from '@heroicons/react/24/solid';

const faqs = [
    {
        question: "Como funciona o acesso ao conteúdo?",
        answer: "Após a confirmação do pagamento, você receberá acesso imediato à plataforma com todo o material, incluindo a aula gravada, materiais de apoio e orientações para começar."
    },
    {
        question: "Preciso assinar a plataforma TEC Concursos?",
        answer: "Sim, o método foi desenvolvido para ser aplicado usando a plataforma TEC Concursos, que é a mais completa para estudos por questões. O DAQ Essencial não inclui a assinatura do TEC, mas te ensina a usá-lo com máxima eficiência."
    },
    {
        question: "O método serve para qualquer concurso?",
        answer: "Sim! O DAQ Essencial é um método universal de estudo por questões que pode ser aplicado a qualquer concurso público. As técnicas são adaptáveis a todas as áreas e níveis de concursos."
    }
];

// 1. DEFINIÇÃO DO TIPO PARA AS PROPRIEDADES DO COMPONENTE
type FaqItemProps = {
  faq: {
    question: string;
    answer: string;
  };
  isOpen: boolean;
  onClick: () => void;
};

// 2. APLICAÇÃO DO TIPO NO LUGAR DO "any"
const FaqItem = ({ faq, isOpen, onClick }: FaqItemProps) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <button onClick={onClick} className="flex justify-between items-center w-full text-left">
            <h4 className="font-semibold text-lg text-slate-800">{faq.question}</h4>
            <ChevronDownIcon className={`w-5 h-5 text-orange-500 transition-transform duration-300 ${isOpen ? 'transform rotate-180' : ''}`} />
        </button>
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                >
                    <p className="mt-4 text-slate-600">{faq.answer}</p>
                </motion.div>
            )}
        </AnimatePresence>
    </div>
);

export default function Faq() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section id="faq" className="py-16 sm:py-24 bg-slate-50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-slate-900 mb-2">Perguntas frequentes</h2>
                    <p className="text-slate-600 max-w-2xl mx-auto">Tire suas últimas dúvidas sobre o método e a mentoria.</p>
                </div>
                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <FaqItem
                            key={index}
                            faq={faq}
                            isOpen={openIndex === index}
                            onClick={() => setOpenIndex(openIndex === index ? null : index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}