'use client';

import { motion } from 'framer-motion';
import { Icon } from '@/components/ui/Icon';
import { WHY_US } from '@/utils/constants';
import type { WhyUsItem } from '@/types';
import type { IconName } from '@/components/ui/Icon';

export function WhyUs() {
  return (
    <section className="relative bg-section py-12 sm:py-20 lg:py-28" aria-labelledby="why-us-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 id="why-us-heading" className="font-serif text-2xl font-semibold text-white sm:text-3xl md:text-4xl lg:text-5xl">
            Why <span className="text-gold-gradient">Choose Us</span>
          </h2>
          <p className="mt-3 sm:mt-4 max-w-2xl mx-auto text-sm sm:text-base text-zinc-400">
            We stand apart through our commitment to trust, transparency, and your peace of mind.
          </p>
        </motion.div>

        <div className="mt-10 sm:mt-16 grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_US.map((item, index) => (
            <WhyUsCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUsCard({ item, index }: { item: WhyUsItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group rounded-xl border border-[var(--border)] bg-[var(--surface-card)]/80 backdrop-blur-sm p-5 sm:p-6 transition-all duration-300 hover:border-[var(--gold)]/40 hover:shadow-gold hover:bg-[var(--surface-card)]"
    >
      <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-xl bg-[var(--gold-muted)] text-[var(--gold)]">
        <Icon name={item.icon as IconName} size={28} />
      </div>
      <h3 className="mt-4 font-serif text-xl font-semibold text-white">{item.title}</h3>
      <p className="mt-2 text-zinc-400">{item.description}</p>
    </motion.div>
  );
}
