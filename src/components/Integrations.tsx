import { Section } from './ui/Section';
import { motion } from 'framer-motion';

const logos = [
  { name: "Gemini", color: "text-blue-400" },
  { name: "N8N", color: "text-red-400" },
  { name: "OpenAI", color: "text-green-400" },
  { name: "Supabase", color: "text-emerald-400" },
  { name: "Google Workspace", color: "text-yellow-400" },
];

export const Integrations = () => {
  return (
    <Section className="overflow-hidden !px-0">
      <div className="px-6 md:px-12 lg:px-24 mb-16 text-center">
        <h2 className="text-4xl md:text-6xl font-medium mb-6">Integrações</h2>
        <p className="text-secondary text-xl max-w-3xl mx-auto">
          Conecte facilmente com as principais ferramentas do mercado e potencialize seus fluxos de trabalho. Automatize, centralize e otimize processos com integrações inteligentes e seguras.
        </p>
      </div>

      {/* Marquee Effect */}
      <div className="relative flex w-full overflow-hidden py-12 bg-white/5 border-y border-white/10">
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-10 pointer-events-none"></div>
        
        <motion.div 
          className="flex gap-16 md:gap-32 whitespace-nowrap px-16"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
        >
          {[...logos, ...logos, ...logos, ...logos].map((logo, idx) => (
            <div key={idx} className="flex items-center gap-4 opacity-70 hover:opacity-100 transition-opacity">
              {/* Placeholder for Logo - Using stylized text */}
              <span className={`text-3xl md:text-4xl font-bold tracking-tight ${logo.color}`}>
                {logo.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
};
