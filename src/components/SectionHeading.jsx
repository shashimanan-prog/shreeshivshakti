import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
}) {
  const centered = align === 'center';
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55 }}
      className={`mb-12 ${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}
    >
      {eyebrow && (
        <div
          className={`mb-3 inline-flex items-center gap-3 ${
            centered ? 'justify-center' : ''
          }`}
        >
          <span className="h-[1px] w-8 bg-gold" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-dark">
            {eyebrow}
          </span>
          {centered && <span className="h-[1px] w-8 bg-gold" />}
        </div>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.15] ${
          light ? 'text-white' : 'text-charcoal'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-sm sm:text-base leading-relaxed ${
            light ? 'text-ivory/80' : 'text-ink/80'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
