import { Section } from './ui/Section';
import { Bot, MessageSquare, BarChart3, Workflow, Repeat, TrendingUp, ArrowUpRight } from 'lucide-react';
import { assets } from '../data/assets';

const solutions = [
  {
    icon: Bot,
    title: "Automação 24/7",
    desc: "Automatize tarefas repetitivas e ganhe produtividade com fluxos inteligentes.",
    image: assets.project1
  },
  {
    icon: MessageSquare,
    title: "Atendimento IA",
    desc: "Chatbots e assistentes virtuais treinados para oferecer suporte eficiente.",
    image: assets.project2
  },
  {
    icon: BarChart3,
    title: "Análise de Dados",
    desc: "Transforme dados em decisões estratégicas com inteligência artificial.",
    image: assets.project3
  },
  {
    icon: Workflow,
    title: "Integração",
    desc: "Conecte diferentes plataformas e otimize sua operação.",
    image: assets.project4
  },
  {
    icon: Repeat,
    title: "Follow-up",
    desc: "Garanta que cada lead seja acompanhado até a conversão.",
    image: assets.otherProject1
  },
  {
    icon: TrendingUp,
    title: "Resultados",
    desc: "Maximize oportunidades de vendas e veja resultados reais.",
    image: assets.otherProject2
  }
];

export const Solutions = () => {
  return (
    <Section id="solutions">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
        <h2 className="text-5xl md:text-7xl font-medium tracking-tight">Soluções</h2>
        <div className="flex flex-col items-end text-right">
            <p className="text-secondary text-xl max-w-md mb-4">
                Como projetamos o futuro da sua empresa com automação inteligente.
            </p>
            <span className="px-4 py-1 rounded-full border border-white/20 text-xs uppercase tracking-widest">
                Serviços Premium
            </span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {solutions.map((item, idx) => (
          <div key={idx} className="group relative flex flex-col gap-4 cursor-pointer">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-white/5">
                <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute top-4 right-4 w-10 h-10 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowUpRight className="w-5 h-5 text-white" />
                </div>
            </div>
            
            <div className="flex flex-col gap-2">
                <h3 className="text-2xl font-medium text-white flex items-center gap-3">
                    {item.title}
                </h3>
                <p className="text-secondary text-sm leading-relaxed max-w-xs">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};
