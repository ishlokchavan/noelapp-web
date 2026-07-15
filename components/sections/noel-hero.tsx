'use client';

import { motion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1] as const;

/* App Store download badge — self-contained inline SVG so it renders crisp
   at any size with no external asset. Links out to the App Store listing;
   swap the href for the real product URL once the app ships. */
function AppStoreBadge() {
  return (
    <a
      href="https://apps.apple.com/app/noel"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Download Noel on the App Store"
      className="group inline-flex items-center gap-3 rounded-xl bg-ink px-5 py-3 text-white transition-transform duration-300 hover:-translate-y-0.5"
    >
      <svg viewBox="0 0 384 512" className="h-7 w-7 fill-current" aria-hidden="true">
        <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
      </svg>
      <span className="flex flex-col items-start leading-none">
        <span className="text-[11px] font-normal opacity-80">Download on the</span>
        <span className="text-lg font-semibold tracking-tight">App Store</span>
      </span>
    </a>
  );
}

/* Google Play download badge — inline SVG matching the App Store badge so the
   two sit as a balanced pair. */
function PlayStoreBadge() {
  return (
    <a
      href="https://play.google.com/store/apps/details?id=com.noel"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Get Noel on Google Play"
      className="group inline-flex items-center gap-3 rounded-xl bg-ink px-5 py-3 text-white transition-transform duration-300 hover:-translate-y-0.5"
    >
      <svg viewBox="0 0 512 512" className="h-7 w-7" aria-hidden="true">
        <path fill="#00d3ff" d="M48 59.5C44.9 63 43 68.2 43 74.9v362.2c0 6.7 1.9 11.9 5 15.4l1.2 1.1L252 250.6v-4.8L49.2 58.4z" />
        <path fill="#ffce00" d="m320 318.4-67.6-67.8v-4.8l67.7-67.7 1.5.9 80.2 45.6c22.9 13 22.9 34.3 0 47.4l-80.2 45.5z" />
        <path fill="#ff3b30" d="m321.5 317.5-69.1-69.3L48 452.4c7.6 8 20 9 34.1.9l239.4-135.8" />
        <path fill="#00e676" d="M321.5 178.9 82.1 43.2C68 35 55.6 36.1 48 44.1l204.4 204.1z" />
      </svg>
      <span className="flex flex-col items-start leading-none">
        <span className="text-[11px] font-normal opacity-80">GET IT ON</span>
        <span className="text-lg font-semibold tracking-tight">Google Play</span>
      </span>
    </a>
  );
}

export function NoelHero() {
  return (
    <main className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-paper">
      {/* Soft ambient wash behind the content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(60% 50% at 50% 0%, rgba(1,113,227,0.10) 0%, rgba(1,113,227,0) 70%)',
        }}
      />

      {/* Minimal brand mark, top-left */}
      <header className="container-x flex items-center py-6">
        <span
          className="font-display text-2xl font-semibold tracking-tight text-ink"
          style={{ letterSpacing: '-0.03em' }}
        >
          Noel
        </span>
      </header>

      {/* Hero */}
      <section className="container-x flex flex-1 flex-col items-center justify-center py-16 text-center">
        <motion.p
          className="eyebrow mb-5"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          The social network for real estate
        </motion.p>

        <motion.h1
          className="display-xl max-w-4xl text-balance"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.06, ease }}
        >
          Where properties get social.
        </motion.h1>

        <motion.p
          className="subhead mx-auto mt-6 max-w-xl text-pretty"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.14, ease }}
        >
          Follow homes you love, share the ones you list, and discover your
          next place through the people you trust. Noel turns property into a
          feed you actually want to scroll.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease }}
        >
          <AppStoreBadge />
          <PlayStoreBadge />
        </motion.div>

        <motion.p
          className="mt-6 text-sm text-graphite"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.32, ease }}
        >
          Free to download · iOS &amp; Android
        </motion.p>
      </section>
    </main>
  );
}
