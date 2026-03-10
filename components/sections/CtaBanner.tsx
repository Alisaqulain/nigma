'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-section-glow py-12 sm:py-20 lg:py-24" aria-labelledby="cta-heading">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_50%,var(--gold-glow),transparent_70%)]" />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--gold)]/8 to-transparent" />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="gold-border rounded-2xl bg-[var(--surface-card)]/95 backdrop-blur-sm p-6 shadow-premium sm:p-10 lg:p-12 border-[var(--border)]"
        >
          <h2 id="cta-heading" className="font-serif text-2xl font-semibold text-white sm:text-3xl md:text-4xl">
            Ready to Secure Your Future?
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-zinc-400">
            Get a personalized quote in minutes or speak with an advisor for tailored advice.
          </p>
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <Button href="/quote" variant="gold" className="w-full sm:w-auto sm:min-w-[160px] min-h-[48px]">
              Get a Quote
            </Button>
            <Button href="/contact" variant="outline-gold" className="w-full sm:w-auto sm:min-w-[160px] min-h-[48px]">
              Contact Us
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
