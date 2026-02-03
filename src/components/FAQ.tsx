import { Section } from './ui/Section';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "Como funciona a assinatura da AgilizaFlow?",
    answer: "Nossa assinatura oferece acesso contínuo às soluções de automação, suporte e atualizações, sem burocracia e com total flexibilidade."
  },
  {
    question: "Preciso ter conhecimento técnico para usar os serviços?",
    answer: "Não! Nossa equipe cuida de toda a parte técnica, desde a implementação até o suporte, para que você foque no seu negócio."
  },
  {
    question: "Posso cancelar quando quiser?",
    answer: "Sim, você pode cancelar sua assinatura a qualquer momento, sem taxas extras ou complicações."
  },
  {
    question: "A AgilizaFlow faz integrações com outros sistemas?",
    answer: "Sim! Realizamos integrações com diversas plataformas e sistemas para potencializar seus fluxos de trabalho."
  },
  {
    question: "Como posso acompanhar o andamento dos projetos?",
    answer: "Você recebe atualizações frequentes e pode acompanhar tudo por nossos canais de comunicação e relatórios personalizados."
  }
];

export const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <Section className="max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-medium mb-4">Perguntas Frequentes</h2>
        <p className="text-secondary text-lg">
          Dúvidas sobre nossos serviços? Confira abaixo as respostas.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {faqs.map((faq, idx) => (
          <div key={idx} className="border-b border-white/10 pb-4">
            <button
              onClick={() => setActiveIndex(activeIndex === idx ? null : idx)}
              className="w-full flex items-center justify-between py-4 text-left group"
            >
              <span className="text-xl font-medium text-white group-hover:text-accent-blue transition-colors">
                {faq.question}
              </span>
              <div className="p-2 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
                {activeIndex === idx ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
              </div>
            </button>
            <AnimatePresence>
              {activeIndex === idx && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="text-secondary pb-4 text-lg leading-relaxed">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </Section>
  );
};
