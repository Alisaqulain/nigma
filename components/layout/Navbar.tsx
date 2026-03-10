'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '@/utils/constants';
import { IMAGES } from '@/utils/images';
import { Button } from '@/components/ui/Button';

const LOGO_SRC = IMAGES.logo;

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass shadow-premium' : 'bg-transparent'
      }`}
    >
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:px-6 sm:py-0 lg:px-8 min-h-[64px] sm:min-h-[72px] lg:min-h-[80px]" aria-label="Main navigation">
        <Link href="/" className="flex items-center gap-2 shrink-0 min-h-[44px] min-w-[44px] items-center justify-start" aria-label="Nigam Financial Services - Home">
          <Image
            src={LOGO_SRC}
            alt=""
            width={200}
            height={80}
            className="h-12 w-auto max-w-[160px] object-contain sm:h-16 sm:max-w-[200px] lg:h-20"
            priority
          />
        </Link>

        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-5 md:flex lg:gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative whitespace-nowrap text-sm font-medium text-zinc-300 transition-colors hover:text-[var(--gold)]"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-[var(--gold)] transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          ))}
        </div>

        <div className="hidden shrink-0 md:block">
          <Button href="/quote" variant="gold" className="rounded-lg px-5 py-2.5 text-sm">
            Get a Quote
          </Button>
        </div>

        <button
          type="button"
          className="rounded-lg p-3 text-zinc-300 hover:bg-white/5 md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="glass border-t border-[var(--border)] md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4 pb-6 max-h-[calc(100vh-80px)] overflow-y-auto">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-lg px-4 py-3.5 text-zinc-300 hover:bg-white/5 hover:text-[var(--gold)] min-h-[48px] flex items-center"
                >
                  {link.label}
                </Link>
              ))}
              <Button
                href="/quote"
                variant="gold"
                className="mt-3 w-full justify-center min-h-[48px]"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Get a Quote
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
