import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface SectionHeadingRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function SectionHeadingReveal({
  children,
  className = '',
  delay = 0,
}: SectionHeadingRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
