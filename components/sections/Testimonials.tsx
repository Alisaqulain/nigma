'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { TESTIMONIALS } from '@/utils/constants';
import type { Testimonial as TestimonialType } from '@/types';

export function Testimonials() {
  return (
    <section className="relative bg-section-alt py-12 sm:py-20 lg:py-28" aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 id="testimonials-heading" className="font-serif text-2xl font-semibold text-white sm:text-3xl md:text-4xl lg:text-5xl">
            What Our <span className="text-gold-gradient">Clients Say</span>
          </h2>
          <p className="mt-3 sm:mt-4 max-w-2xl mx-auto text-sm sm:text-base text-zinc-400">
            Trusted by families and businesses across the country.
          </p>
        </motion.div>

        <div className="mt-10 sm:mt-16 grid gap-6 sm:gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.name} testimonial={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ testimonial, index }: { testimonial: TestimonialType; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="gold-border rounded-xl p-5 sm:p-6 shadow-premium bg-[var(--surface-card)]/90 backdrop-blur-sm border-[var(--border)]"
    >
      <p className="text-sm sm:text-base text-zinc-300">&ldquo;{testimonial.content}&rdquo;</p>
      <div className="mt-4 flex items-center gap-3">
        {testimonial.avatar ? (
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-[var(--gold)]/40 ring-2 ring-[var(--background)]">
            <Image
              src={testimonial.avatar}
              alt={`${testimonial.name} - ${testimonial.role}`}
              fill
              className="object-cover"
              sizes="48px"
            />
          </div>
        ) : (
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--gold-muted)] font-serif text-lg font-semibold text-[var(--gold)]">
            {testimonial.name.charAt(0)}
          </div>
        )}
        <div>
          <p className="font-semibold text-white">{testimonial.name}</p>
          <p className="text-sm text-zinc-500">{testimonial.role}</p>
        </div>
      </div>
    </motion.div>
  );
}
