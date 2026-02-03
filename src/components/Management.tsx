import React, { useState } from 'react';
import { Section } from './ui/Section';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const features = [
  {
    id: 'updates',
    label: 'Atualizações Estratégicas',
    title: 'Mantenha suas automações sempre alinhadas',
    description: 'Seu negócio evolui, e suas automações também. Garantimos melhorias contínuas para que você nunca fique para trás no mercado.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop'
  },
  {
    id: 'support',
    label: 'Suporte Humanizado',
    title: 'Equipe pronta para ajudar',
    description: 'Nada de robôs falando com robôs quando você precisa de ajuda. Nossa equipe oferece atendimento próximo, rápido e focado na sua solução.',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=2787&auto=format&fit=crop'
  },
  {
    id: 'approval',
    label: 'Pré Aprovação',
    title: 'Validado antes de ir ao ar',
    description: 'Implementamos apenas quando você estiver 100% satisfeito. Cada automação é testada, validada e aprovada por você antes de entrar em produção.',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2940&auto=format&fit=crop'
  },
  {
    id: 'custom',
    label: 'Soluções Personalizadas',
    title: 'Automação exclusiva para você',
    description: 'Não acreditamos em soluções de prateleira. Analisamos seus processos e criamos automações adaptadas exatamente à realidade do seu negócio.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2940&auto=format&fit=crop'
  }
];

export const Management = () => {
  const [activeTab, setActiveTab] = useState(features[0]);

  return (
    <Section className="py-32 relative">
       {/* Background line decoration */}
       <div className="absolute top-0 left-0 w-full h-[1px] bg-white/10" />

      <div className="grid lg:grid-cols-12 gap-16">
        <div className="lg:col-span-5 flex flex-col justify-center">
          <h2 className="text-5xl md:text-6xl font-medium text-white mb-12 leading-tight">
            Gestão <br/> Inteligente
          </h2>

          <div className="flex flex-col relative">
             {/* Vertical line for tabs */}
            <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-white/10" />
            
            {features.map((feature) => (
              <button
                key={feature.id}
                onClick={() => setActiveTab(feature)}
                className="group relative pl-8 py-6 text-left transition-all duration-300"
              >
                {activeTab.id === feature.id && (
                    <motion.div 
                        layoutId="activeTabIndicator"
                        className="absolute left-0 top-0 bottom-0 w-[2px] bg-white"
                    />
                )}
                <span className={`text-2xl md:text-3xl font-medium transition-colors duration-300 ${
                  activeTab.id === feature.id
                    ? 'text-white'
                    : 'text-white/40 group-hover:text-white/70'
                }`}>
                    {feature.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="relative h-[600px] rounded-[40px] overflow-hidden"
            >
              <img
                src={activeTab.image}
                alt={activeTab.title}
                className="absolute inset-0 w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              
              <div className="absolute bottom-0 left-0 p-12">
                <h3 className="text-3xl font-medium text-white mb-4">
                  {activeTab.title}
                </h3>
                <p className="text-white/70 text-lg leading-relaxed max-w-lg mb-8">
                  {activeTab.description}
                </p>
                
                <button className="flex items-center gap-2 text-white border-b border-white pb-1 hover:text-brand-green hover:border-brand-green transition-colors">
                    Saiba mais <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
};
