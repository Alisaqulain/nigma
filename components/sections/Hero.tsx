'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';

const HERO_VIDEO_SRC = '/Arambhya_financial_services___add_the_company_name_7352f5ab8a.mp4';

export function Hero() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden bg-[var(--background)]">
      <div className="absolute inset-0 min-h-[90vh]">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
          aria-hidden
        >
          <source src={HERO_VIDEO_SRC} type="video/mp4" />
        </video>
      </div>
      {/* Overlay: blend video with site theme */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-[var(--background)]/95 via-[var(--background)]/75 to-[var(--background)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      />
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--background)]/90"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,var(--gold-glow),transparent_50%)]" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--gold)]/50 to-transparent" />

      <div className="relative mx-auto flex min-h-[85vh] sm:min-h-[90vh] max-w-7xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-serif text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[var(--gold)] sm:text-sm"
        >
          Nigam Financial Services
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-3 sm:mt-4 font-serif text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl"
        >
          Secure Your Future
          <br />
          <span className="text-gold-gradient">with Confidence</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 sm:mt-6 max-w-2xl text-base text-zinc-400 sm:text-lg md:text-xl px-1"
        >
          Financial protection and insurance solutions tailored for you and your business.
          Trust, transparency, and peace of mind—every step of the way.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Button href="/quote" variant="gold" className="!px-5 !py-2.5 !text-sm !min-h-0 font-medium rounded-md">
            Get a Quote
          </Button>
          <Button href="/contact" variant="outline-gold" className="!px-5 !py-2.5 !text-sm !min-h-0 font-medium rounded-md">
            Talk to an Advisor
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
