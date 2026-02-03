import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { assets } from '../data/assets';

export const Hero = () => {
  return (
    <section className="relative w-full min-h-screen pt-32 pb-12 px-6 md:px-12 lg:px-20 flex flex-col justify-center">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
        <div className="lg:col-span-8">
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-[6.5rem] font-medium leading-[1.05] tracking-tight mb-8"
          >
            Transforme <br />
            sua empresa <br />
            <span className="text-secondary">com IA 24/7</span>
          </motion.h1>
        </div>

        <div className="lg:col-span-4 flex flex-col justify-end pb-4">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, delay: 0.2 }}
             className="flex flex-col gap-8"
          >
            <p className="text-secondary text-lg leading-relaxed max-w-md">
              Soluções sob medida para revolucionar sua empresa. Maximize produtividade, reduza custos e aumente vendas com automações inteligentes.
            </p>
            
            <a href="#solutions" className="group flex items-center gap-4 text-white hover:text-white/70 transition-colors">
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white transition-colors">
                <ArrowDown className="w-5 h-5 animate-bounce" />
              </div>
              <span className="text-sm font-medium uppercase tracking-wide">Descubra Mais</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Abstract Image from Figma */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="mt-20 w-full h-[400px] md:h-[600px] rounded-lg overflow-hidden relative"
      >
        <img 
          src={assets.heroImage} 
          alt="Abstract 3D Shape" 
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
      </motion.div>
    </section>
  );
};
