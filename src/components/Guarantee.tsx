import { Section } from './ui/Section';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export const Guarantee = () => {
  return (
    <Section className="!py-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        {/* Left Content - The Promise */}
        <div className="flex flex-col gap-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 w-fit">
              <ShieldCheck className="w-4 h-4 text-accent-green" />
              <span className="text-xs font-bold text-white tracking-wider uppercase">Garantia de Performance</span>
            </div>
            
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight leading-[1.1]">
              <span className="text-white">Eliminamos seu maior receio.</span>
            </h2>
            
            <div className="space-y-6 text-lg md:text-xl text-secondary leading-relaxed max-w-xl">
                <p>
                    Você só começa a pagar quando a automação estiver <span className="text-white font-medium">funcionando perfeitamente</span> no seu negócio.
                </p>
                <p>
                    Nossa IA é testada e ajustada até performar exatamente como você precisa – sem erros, sem surpresas.
                </p>
            </div>

            <div className="pt-4">
                <a 
                    href="#contact" 
                    className="inline-flex items-center justify-center px-8 py-4 bg-white text-black text-base font-bold rounded-full hover:bg-gray-200 transition-all duration-300 hover:scale-105"
                >
                  Solicite um Diagnóstico
                </a>
            </div>
        </div>

        {/* Right Content - The Card from Image */}
        <div className="relative">
            {/* Glow effect behind the card */}
            <div className="absolute -inset-1 bg-gradient-to-b from-white/10 to-transparent rounded-[2.5rem] blur-sm opacity-50"></div>
            
            <div className="relative bg-[#0A0A0B] rounded-[2.5rem] p-8 md:p-12 border border-white/10 shadow-2xl overflow-hidden">
                {/* Subtle top gradient inside card */}
                <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white/5 to-transparent pointer-events-none"></div>

                <h3 className="text-2xl md:text-3xl font-medium text-white mb-12 relative z-10">
                    Por que nossos clientes permanecem?
                </h3>
                
                <div className="flex flex-col gap-10 relative z-10">
                    {/* Item 1 - Green */}
                    <div className="flex gap-6 group">
                        <div className="w-1.5 rounded-full bg-[#3EFFB4] shadow-[0_0_12px_rgba(62,255,180,0.6)] h-auto min-h-[3.5rem] mt-1"></div>
                        <div className="flex flex-col gap-2">
                            <h4 className="text-xl font-bold text-white group-hover:text-[#3EFFB4] transition-colors duration-300">
                                Economia de Tempo
                            </h4>
                            <p className="text-secondary text-base leading-relaxed">
                                Economizam de 15 a 20 horas semanais para investir no crescimento.
                            </p>
                        </div>
                    </div>
                    
                    {/* Item 2 - Blue */}
                    <div className="flex gap-6 group">
                        <div className="w-1.5 rounded-full bg-[#53A0FD] shadow-[0_0_12px_rgba(83,160,253,0.6)] h-auto min-h-[3.5rem] mt-1"></div>
                        <div className="flex flex-col gap-2">
                            <h4 className="text-xl font-bold text-white group-hover:text-[#53A0FD] transition-colors duration-300">
                                Evolução Contínua
                            </h4>
                            <p className="text-secondary text-base leading-relaxed">
                                Suporte contínuo e ajustes ilimitados inclusos.
                            </p>
                        </div>
                    </div>
                    
                    {/* Item 3 - Purple */}
                    <div className="flex gap-6 group">
                        <div className="w-1.5 rounded-full bg-[#3023AE] shadow-[0_0_12px_rgba(48,35,174,0.6)] h-auto min-h-[3.5rem] mt-1"></div>
                        <div className="flex flex-col gap-2">
                            <h4 className="text-xl font-bold text-white group-hover:text-[#8b7fff] transition-colors duration-300">
                                Liberdade Total
                            </h4>
                            <p className="text-secondary text-base leading-relaxed">
                                Cancele quando quiser, sem multas. Mas os resultados vão te fazer ficar.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

      </div>
    </Section>
  );
};
