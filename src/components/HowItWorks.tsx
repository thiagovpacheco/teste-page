import { Section } from './ui/Section';
import { Play } from 'lucide-react';

export const HowItWorks = () => {
  return (
    <Section id="how-it-works" className="relative overflow-hidden">
      <div className="flex flex-col gap-12 items-center text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-medium">Como Funciona</h2>
        <p className="text-secondary text-xl max-w-2xl leading-relaxed">
          Descubra como a automação inteligente pode transformar o seu negócio, integrando tecnologia, eficiência e resultados reais.
        </p>
      </div>

      {/* Video Placeholder */}
      <div className="relative w-full max-w-5xl mx-auto aspect-video bg-surface border border-white/10 rounded-2xl overflow-hidden group cursor-pointer">
        {/* Abstract Background for Video Placeholder */}
        <div className="absolute inset-0 bg-gradient-to-br from-surface via-[#1a1a1a] to-black"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 md:w-24 md:h-24 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform duration-300">
            <Play className="w-8 h-8 md:w-10 md:h-10 text-white fill-white ml-1" />
          </div>
        </div>
        <div className="absolute bottom-8 left-8 right-8">
          <div className="h-1 bg-white/20 rounded-full overflow-hidden">
            <div className="h-full w-1/3 bg-accent-blue rounded-full"></div>
          </div>
        </div>
      </div>
    </Section>
  );
};
