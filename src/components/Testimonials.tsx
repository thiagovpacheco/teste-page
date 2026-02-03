import { Section } from './ui/Section';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Patrícia Almeida",
    role: "Analista de Negócios, MarketPro",
    text: "O painel de dados personalizado facilitou muito a tomada de decisões estratégicas. Recomendo a AgilizaFlow!",
    initial: "PA"
  },
  {
    name: "Eduardo Martins",
    role: "Gerente de Projetos, ConnectUp",
    text: "A integração entre nossos sistemas ficou perfeita! O time da AgilizaFlow é muito competente e atencioso.",
    initial: "EM"
  },
  {
    name: "Lucas Pereira",
    role: "Coordenador de Operações, FastBiz",
    text: "A consultoria da AgilizaFlow transformou nossa rotina. Hoje temos processos muito mais ágeis e confiáveis.",
    initial: "LP"
  }
];

export const Testimonials = () => {
  return (
    <Section id="testimonials" className="bg-gradient-to-b from-transparent to-surface/30">
      <h2 className="text-4xl md:text-6xl font-medium mb-16 text-center">O que dizem nossos clientes</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t, idx) => (
          <div key={idx} className="relative p-8 rounded-2xl bg-background border border-white/10 flex flex-col gap-6">
            <Quote className="absolute top-8 right-8 w-10 h-10 text-white/5" />
            
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              ))}
            </div>

            <p className="text-lg text-secondary italic leading-relaxed">"{t.text}"</p>

            <div className="mt-auto flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-white font-bold border border-white/20">
                {t.initial}
              </div>
              <div>
                <h4 className="font-bold text-white">{t.name}</h4>
                <p className="text-sm text-secondary">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};
