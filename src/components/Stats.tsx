import { Section } from './ui/Section';

export const Stats = () => {
  return (
    <Section className="!py-12 border-b border-white/10" noPadding>
      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
        
        <div className="px-6 py-12 md:p-16 flex flex-col items-center text-center group hover:bg-white/5 transition-colors duration-500">
          <span className="text-emerald-400 text-sm font-mono mb-4 bg-emerald-400/10 px-3 py-1 rounded-full">FINANCEIRO</span>
          <h3 className="text-6xl md:text-7xl font-medium text-white mb-2 tracking-tighter">70%</h3>
          <p className="text-secondary text-sm uppercase tracking-widest font-medium">Redução de Custos</p>
        </div>

        <div className="px-6 py-12 md:p-16 flex flex-col items-center text-center group hover:bg-white/5 transition-colors duration-500">
          <span className="text-blue-400 text-sm font-mono mb-4 bg-blue-400/10 px-3 py-1 rounded-full">COMERCIAL</span>
          <h3 className="text-6xl md:text-7xl font-medium text-white mb-2 tracking-tighter">35%</h3>
          <p className="text-secondary text-sm uppercase tracking-widest font-medium">Mais Vendas</p>
        </div>

        <div className="px-6 py-12 md:p-16 flex flex-col items-center text-center group hover:bg-white/5 transition-colors duration-500">
          <span className="text-purple-400 text-sm font-mono mb-4 bg-purple-400/10 px-3 py-1 rounded-full">OPERACIONAL</span>
          <h3 className="text-6xl md:text-7xl font-medium text-white mb-2 tracking-tighter">10x</h3>
          <p className="text-secondary text-sm uppercase tracking-widest font-medium">Mais Produtividade</p>
        </div>

      </div>
    </Section>
  );
};
