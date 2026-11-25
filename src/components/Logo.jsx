import React from 'react';
import { Link } from 'react-router-dom';

export default function Logo({ className = '', imgClassName = 'h-12 sm:h-14' }) {
  return (
    <Link
      to="/"
      aria-label="Campus Grid homepage"
      className={`inline-flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-lg ${className}`}
    >
      <img
        src="/images/campus-grid-logo.webp"
        alt="Campus Grid"
        width={550}
        height={548}
        className={`${imgClassName} w-auto object-contain transition-transform duration-200 group-hover:scale-105`}
      />
    </Link>
  );
}
