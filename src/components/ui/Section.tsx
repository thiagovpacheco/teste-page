import { ReactNode } from 'react';
import { clsx } from 'clsx';

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  noPadding?: boolean;
}

export const Section = ({ children, className, id, noPadding = false }: SectionProps) => {
  return (
    <section id={id} className={clsx('w-full max-w-[1440px] mx-auto', !noPadding && 'px-6 md:px-12 lg:px-20 py-20 md:py-32', className)}>
      {children}
    </section>
  );
};
