import React from "react";

/**
 * DentAI — Landing page (Accueil)
 * Recreated from the provided mockup.
 * Note: the hero graphic is an original illustration inspired by the mockup's
 * composition (person + phone + tooth/AI motif) rather than a copy of the
 * source photo, since real photos can't be reproduced.
 */

const NAV_LINKS = ["Accueil", "À propos", "Fonctionnalités", "Centres de santé", "Contact"];

const FEATURES = [
  {
    title: "Analyse IA précise",
    icon: (
      <path d="M12 2a5 5 0 0 1 5 5v1.17A4 4 0 0 1 20 12v1a4 4 0 0 1-2 3.46V18a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4v-1.54A4 4 0 0 1 4 13v-1a4 4 0 0 1 3-3.87V7a5 5 0 0 1 5-5Z" />
    ),
  },
  {
    title: "Résultats instantanés",
    icon: <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />,
  },
  {
    title: "Conseils personnalisés",
    icon: (
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
    ),
  },
  {
    title: "Centres de santé à proximité",
    icon: (
      <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11Zm0-8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
    ),
  },
];

function FeatureIcon({ children }) {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="#2f6fed" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

/** Original hero illustration: stylized person with a phone, tooth + AI motif. */
function HeroIllustration() {
  return (
    <svg viewBox="0 0 480 480" className="w-full h-auto max-w-md mx-auto" role="img" aria-label="Illustration d'une personne utilisant l'application DentAI sur son téléphone">
      <defs>
        <linearGradient id="blob" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#eaf1ff" />
          <stop offset="100%" stopColor="#dbe8ff" />
        </linearGradient>
        <linearGradient id="tooth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#cfe0ff" />
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#8fb4ff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#8fb4ff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* backdrop blob */}
      <path d="M240 40c95 0 172 78 172 190S345 430 240 440C120 452 30 372 30 250 30 130 130 40 240 40Z" fill="url(#blob)" />

      {/* floating glow behind the tooth */}
      <circle cx="330" cy="140" r="90" fill="url(#glow)" />

      {/* person: simplified silhouette */}
      <g>
        {/* hair/head */}
        <circle cx="205" cy="150" r="46" fill="#2b2f3a" />
        <circle cx="205" cy="158" r="38" fill="#f2c6a0" />
        {/* body / hoodie */}
        <path d="M120 460c2-70 30-118 85-132 8 14 22 22 38 22s30-8 38-22c55 14 83 62 85 132Z" fill="#9db6e6" />
        <path d="M120 460c2-70 30-118 85-132 8 14 22 22 38 22 4 0 8 0 12-1-46 6-78 44-92 111Z" fill="#87a3dd" />
        {/* arm holding phone */}
        <path d="M300 320c26 10 44 34 46 66l-30 6c-4-26-16-44-34-52Z" fill="#9db6e6" />
        {/* phone */}
        <rect x="292" y="330" width="54" height="96" rx="10" fill="#1f2430" />
        <rect x="298" y="340" width="42" height="70" rx="3" fill="#eaf1ff" />
        {/* small chat bubble icon on phone screen */}
        <circle cx="319" cy="365" r="10" fill="#2f6fed" />
        <path d="M314 365h10M319 360v10" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* tooth icon, floating */}
      <g transform="translate(300 60)">
        <path
          d="M30 6c11 0 20 8 20 20 0 10-4 18-7 28-2 8-3 18-11 18-6 0-7-9-9-16-1 3-3 16-9 16-8 0-9-10-11-18-3-10-7-18-7-28C-4 14 5 6 16 6c5 0 9 2 14 2s9-2 0-2Z"
          fill="url(#tooth)"
          stroke="#c3d6f7"
          strokeWidth="1.5"
        />
        <circle cx="18" cy="26" r="3" fill="#bcd0f5" />
      </g>

      {/* orbiting dots (AI motif) */}
      <circle cx="380" cy="90" r="4" fill="#2f6fed" />
      <circle cx="400" cy="130" r="3" fill="#7ea3f2" />
      <circle cx="270" cy="70" r="3" fill="#7ea3f2" />
      <path d="M300 90c30-24 70-20 90 8" fill="none" stroke="#a9c3f7" strokeWidth="2" strokeDasharray="3 6" />

      {/* small floating UI chip: camera */}
      <g transform="translate(100 250)">
        <rect width="56" height="56" rx="16" fill="#ffffff" stroke="#e3ecfb" strokeWidth="1.5" />
        <path d="M18 22h6l3-4h6l3 4h6a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H18a2 2 0 0 1-2-2V24a2 2 0 0 1 2-2Z" fill="none" stroke="#2f6fed" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="28" cy="32" r="6" fill="none" stroke="#2f6fed" strokeWidth="1.6" />
      </g>
    </svg>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-slate-100">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 font-semibold text-lg">
            <span className="inline-flex w-8 h-8 rounded-full bg-blue-50 items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-4.5 h-4.5" fill="#2f6fed">
                <path d="M12 2c-3 0-6 2-6 6 0 3 1 5 1.5 8s1 6 3 6c1.5 0 2-3 2.5-5 .5 2 1 5 2.5 5 2 0 2.5-3 3-6s1.5-5 1.5-8c0-4-3-6-6-6-1 0-1.5.4-2 .4S13 2 12 2Z" />
              </svg>
            </span>
            DentAI
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm text-slate-600">
            {NAV_LINKS.map((link) => (
              <a key={link} href="#" className="hover:text-slate-900 transition-colors">
                {link}
              </a>
            ))}
          </nav>

          <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors">
            Se connecter
          </button>
        </div>
      </header>

      {/* Hero */}
      <main className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight">
            Votre santé bucco-dentaire
            <br />
            entre de <span className="text-blue-600">bonnes mains</span>
          </h1>

          <p className="mt-6 text-slate-600 text-lg leading-relaxed max-w-lg">
            DentAI utilise l'intelligence artificielle pour analyser vos symptômes,
            détecter les pathologies et vous orienter vers les meilleurs soins.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-full transition-colors">
              Commencer une analyse
            </button>
            <button className="border border-slate-200 hover:border-slate-300 text-slate-700 font-medium px-6 py-3 rounded-full transition-colors">
              En savoir plus
            </button>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5">
            {FEATURES.map((f) => (
              <div key={f.title} className="flex items-center gap-3">
                <span className="inline-flex w-9 h-9 rounded-full bg-blue-50 items-center justify-center shrink-0">
                  <FeatureIcon>{f.icon}</FeatureIcon>
                </span>
                <span className="text-sm text-slate-700">{f.title}</span>
              </div>
            ))}
          </div>
        </div>

        <HeroIllustration />
      </main>
    </div>
  );
}
