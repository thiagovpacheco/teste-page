import { Menu, Zap, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={clsx(
        "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-12 transition-all duration-300",
        scrolled ? "bg-black/80 backdrop-blur-md py-4 border-b border-white/5" : "bg-transparent"
      )}>
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group z-50">
          <div className="w-8 h-8 bg-white text-black rounded flex items-center justify-center group-hover:scale-105 transition-transform">
            <Zap className="w-5 h-5 fill-black" />
          </div>
          <span className="text-lg font-bold tracking-tight">AgilizaFlow</span>
        </a>

        {/* Center Links (Desktop) */}
        <div className="hidden md:flex items-center gap-10 text-sm font-medium">
          <a href="#how-it-works" className="text-white hover:text-white/70 transition-colors">Como Funciona</a>
          <a href="#solutions" className="text-white hover:text-white/70 transition-colors">Soluções</a>
          <a href="#management" className="text-white hover:text-white/70 transition-colors">Gestão</a>
          <a href="#contact" className="text-white hover:text-white/70 transition-colors">Contato</a>
        </div>

        {/* CTA & Mobile Menu */}
        <div className="flex items-center gap-6 z-50">
          <a 
            href="#contact" 
            className="hidden md:inline-flex text-sm font-medium text-white hover:text-white/70 transition-colors"
          >
            Diagnóstico →
          </a>
          
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 text-white md:hidden"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black flex flex-col justify-center px-6 md:hidden"
          >
            <div className="flex flex-col gap-8 text-3xl font-light tracking-tight">
              <a href="#how-it-works" onClick={() => setIsOpen(false)}>Como Funciona</a>
              <a href="#solutions" onClick={() => setIsOpen(false)}>Soluções</a>
              <a href="#management" onClick={() => setIsOpen(false)}>Gestão</a>
              <a href="#testimonials" onClick={() => setIsOpen(false)}>Depoimentos</a>
              <a href="#contact" onClick={() => setIsOpen(false)}>Contato</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
