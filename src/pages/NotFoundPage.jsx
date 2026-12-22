import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Search } from 'lucide-react';
import { pageVariants } from '../utils/motion';

export default function NotFoundPage() {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="py-14 sm:py-20 text-center space-y-5"
    >
      <p className="font-mono text-sm font-medium text-accent tabular-nums">404</p>
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white-2">
        Page not found
      </h2>
      <p className="text-sm text-muted max-w-md mx-auto leading-relaxed">
        The link you opened does not match any page in this portfolio. Head back to the overview or search for what you need.
      </p>
      <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-xs font-semibold text-smoky hover:bg-accent-hover transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Go to About</span>
        </Link>
        <Link
          to="/search"
          className="inline-flex items-center gap-2 rounded-xl border border-jet bg-eerie-1 px-5 py-2.5 text-xs font-medium text-white-2 hover:border-accent hover:text-accent transition-colors"
        >
          <Search className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Search site</span>
        </Link>
      </div>
    </motion.div>
  );
}
