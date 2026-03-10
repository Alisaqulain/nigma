'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Icon } from '@/components/ui/Icon';
import { CONTACT_INFO, NAV_LINKS } from '@/utils/constants';
import { IMAGES } from '@/utils/images';

const LOGO_SRC = IMAGES.logo;

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[var(--border)] overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={IMAGES.footer}
          alt=""
          fill
          className="object-cover object-center opacity-30"
          sizes="100vw"
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--background)] via-[var(--background-mid)] to-[var(--background)]/98" />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="grid gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="min-w-0">
            <Link href="/" className="inline-block focus:outline-none focus:ring-2 focus:ring-[var(--gold)] focus:ring-offset-2 focus:ring-offset-[var(--background)] rounded">
              <Image
                src={LOGO_SRC}
                alt="Nigam Financial Services"
                width={200}
                height={72}
                className="h-20 w-auto max-w-[180px] object-contain sm:h-24"
              />
            </Link>
            <p className="mt-4 text-sm text-zinc-500 leading-relaxed">
              Securing your future with confidence. Premium insurance and financial solutions.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-[var(--gold)]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-400 transition-colors hover:text-[var(--gold)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-[var(--gold)]">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-400">
              <li className="flex items-center gap-2">
                <Icon name="mail" size={18} className="shrink-0 text-[var(--gold)]" />
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-[var(--gold)] break-all py-1 min-h-[44px] flex items-center" target="_blank" rel="noopener noreferrer">
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="flex flex-col gap-1">
                <span className="flex items-center gap-2">
                  <Icon name="phone" size={18} className="shrink-0 text-[var(--gold)]" />
                  <span className="text-zinc-400">Call us</span>
                </span>
                <span className="flex flex-wrap items-center gap-x-2 gap-y-2 pl-7">
                  {CONTACT_INFO.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s/g, '')}`}
                      className="hover:text-[var(--gold)] py-2 min-h-[44px] flex items-center"
                    >
                      {phone}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Icon name="map-pin" size={18} className="mt-1 shrink-0 text-[var(--gold)]" />
                <span className="pt-0.5">{CONTACT_INFO.address}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-[var(--gold)]">
              Follow Us
            </h3>
            <p className="mt-4 text-sm text-zinc-500">
              Stay connected for updates and financial insights.
            </p>
          </div>
        </div>

        <div className="relative mt-12 border-t border-[var(--border)] pt-8 text-center text-sm text-zinc-500">
          © {currentYear} Nigam Financial Services. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
