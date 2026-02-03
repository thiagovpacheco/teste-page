import { Section } from './ui/Section';
import { ArrowUp, Zap, ArrowRight } from 'lucide-react';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-black pt-24 pb-12" id="contact">
      <Section noPadding className="px-6 md:px-12 lg:px-20">
        
        {/* Call to Action Area - Mimicking the colorful shapes from Figma but keeping it dark/classy */}
        <div className="relative rounded-[3rem] bg-[#111] border border-white/10 overflow-hidden p-12 md:p-24 mb-24 text-center">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-accent-purple/20 blur-[120px] rounded-full pointer-events-none"></div>
            
            <div className="relative z-10 flex flex-col items-center gap-8">
                <h2 className="text-4xl md:text-6xl font-medium tracking-tight">
                    Pronto para escalar?
                </h2>
                <p className="text-secondary text-xl max-w-2xl">
                    Fale conosco se quiser colaborar ou simplesmente bater um papo sobre o futuro da sua empresa.
                </p>
                <a href="mailto:contato@agilizaflow.com" className="inline-flex items-center gap-3 text-2xl md:text-4xl font-medium hover:text-white/70 transition-colors border-b border-white/20 pb-1 hover:border-white">
                    contato@agilizaflow.com
                    <ArrowRight className="w-6 h-6 md:w-8 md:h-8" />
                </a>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-white/10 pt-16">
          <div className="md:col-span-2 flex flex-col gap-6">
            <div className="flex items-center gap-2">
                <Zap className="w-6 h-6 text-white fill-white" />
                <span className="text-xl font-bold">AgilizaFlow</span>
            </div>
            <p className="text-secondary text-lg max-w-xs">
                Web3 & AI Product Studio. <br />
                Criando o futuro da automação.
            </p>
          </div>

          <div>
            <h4 className="text-white font-medium mb-6">Menu</h4>
            <ul className="flex flex-col gap-4 text-secondary">
                <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#solutions" className="hover:text-white transition-colors">Soluções</a></li>
                <li><a href="#management" className="hover:text-white transition-colors">Gestão</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contato</a></li>
            </ul>
          </div>

          <div>
             <h4 className="text-white font-medium mb-6">Social</h4>
             <ul className="flex flex-col gap-4 text-secondary">
                <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-white transition-colors">WhatsApp</a></li>
             </ul>
          </div>
        </div>

        <div className="flex justify-between items-center mt-24 pt-8 border-t border-white/10">
            <p className="text-tertiary text-sm">© 2025 AgilizaFlow. Todos os direitos reservados.</p>
            <button 
                onClick={scrollToTop}
                className="flex items-center gap-2 text-secondary hover:text-white transition-colors text-sm"
            >
                Voltar ao topo
                <ArrowUp className="w-4 h-4" />
            </button>
        </div>

      </Section>
    </footer>
  );
};
