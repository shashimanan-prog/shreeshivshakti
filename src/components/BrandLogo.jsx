import React from 'react';
import { Link } from 'react-router-dom';
import brandLogo from '../assets/images/shree-shiv-shakti-logo.png';

export default function BrandLogo({ light = false, compact = false }) {
  return (
    <Link
      to="/"
      className="group inline-flex items-center gap-3 focus:outline-none"
      aria-label="Shree Shiv Shakti – Home"
    >
      <span className="relative flex h-11 w-12 shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-105">
        <img
          src={brandLogo}
          alt="Shree Shiv Shakti emblem"
          className={`h-full w-full object-contain ${
            light
              ? 'drop-shadow-[0_2px_8px_rgba(198,161,91,0.35)]'
              : 'drop-shadow-[0_1px_3px_rgba(37,37,37,0.2)]'
          }`}
        />
      </span>

      <span className="flex flex-col shrink-0">
        <span
          className={`whitespace-nowrap font-display text-[17px] sm:text-[19px] font-semibold uppercase tracking-[0.14em] leading-none transition-colors ${
            light ? 'text-white' : 'text-charcoal'
          }`}
        >
          Shree Shiv Shakti
        </span>
        {!compact && (
          <span
            className={`whitespace-nowrap mt-1 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.22em] leading-none ${
              light ? 'text-gold-light' : 'text-gold-dark'
            }`}
          >
            Transforming Your Home
          </span>
        )}
      </span>
    </Link>
  );
}
