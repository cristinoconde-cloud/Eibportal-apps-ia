'use client';

import { ArrowRight, Bot } from 'lucide-react';
import Link from 'next/link';
import { useTranslation } from '@/lib/i18n/client';
import type { App } from '@/lib/types';
import { motion } from 'framer-motion';

interface AppCardProps {
  app: App;
  index: number;
}

export function AppCard({ app, index }: AppCardProps) {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.35 }}
    >
      <Link
        href={`/apps/${app?.slug ?? ''}`}
        className="group block rounded-xl bg-card border border-border p-6 transition-all hover:border-primary/30 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        style={{ boxShadow: 'var(--shadow-sm)' }}
      >
        <div className="flex items-start gap-4">
          <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 transition-colors group-hover:bg-primary/20">
            <Bot className="h-5 w-5 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-display font-semibold text-lg tracking-tight text-foreground group-hover:text-primary transition-colors">
              {app?.name ?? ''}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
              {app?.description ?? ''}
            </p>
          </div>
          <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-transform group-hover:translate-x-1 shrink-0 mt-1" />
        </div>
        <div className="mt-4 flex justify-end">
          <span className="text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
            {t?.openApp ?? 'Abrir'}
            <ArrowRight className="h-3 w-3" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
