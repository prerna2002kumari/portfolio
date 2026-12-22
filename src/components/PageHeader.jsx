import React from 'react';
import { motion } from 'framer-motion';
import { sectionVariants } from '../utils/motion';

export default function PageHeader({ title, subtitle, action = null }) {
  return (
    <motion.div
      variants={sectionVariants}
      className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6"
    >
      <div>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white-2">
          {title}
        </h2>
        <div className="mt-2.5 h-[3px] w-10 rounded-full bg-accent" aria-hidden="true" />
        {subtitle && (
          <p className="mt-3 text-sm text-muted max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </motion.div>
  );
}
