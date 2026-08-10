import React, { useState } from "react";

function EyeIcon({ open }) {
  return open ? (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.9 17.9A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a20.6 20.6 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 7 11 7a20.6 20.6 0 0 1-2.68 3.68M14.12 14.12a3 3 0 1 1-4.24-4.24" />
      <path d="M1 1l22 22" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2.5" />
      <path d="m3 6.5 9 6 9-6" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="16" rx="2.5" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function ToothLogo() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="#2f6fed">
      <path d="M12 2c-3 0-6 2-6 6 0 3 1 5 1.5 8s1 6 3 6c1.5 0 2-3 2.5-5 .5 2 1 5 2.5 5 2 0 2.5-3 3-6s1.5-5 1.5-8c0-4-3-6-6-6-1 0-1.5.4-2 .4S13 2 12 2Z" />
    </svg>
  );
}

const FIELD =
  "w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";
const LABEL = "block text-sm font-medium text-slate-700 mb-1.5";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    sexe: "",
    dateNaissance: "",
    telephone: "",
    email: "",
    motDePasse: "",
  });

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // Hook up to your signup logic here.
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
        {/* Title */}
        <h1 className="text-xl font-bold text-center text-slate-900">Créer un compte</h1>
        <p className="text-sm text-slate-500 text-center mt-1 mb-6">
          Rejoignez DentAI
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Nom / Prénom */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="nom" className={LABEL}>Nom</label>
              <input
                id="nom"
                type="text"
                value={form.nom}
                onChange={update("nom")}
                className={FIELD}
              />
            </div>
            <div>
              <label htmlFor="prenom" className={LABEL}>Prénom</label>
              <input
                id="prenom"
                type="text"
                value={form.prenom}
                onChange={update("prenom")}
                className={FIELD}
              />
            </div>
          </div>

          {/* Sexe / Date de naissance */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="sexe" className={LABEL}>Sexe</label>
              <div className="relative">
                <select
                  id="sexe"
                  value={form.sexe}
                  onChange={update("sexe")}
                  className={`${FIELD} appearance-none pr-9 text-slate-700`}
                >
                  <option value="" disabled>Sélectionner</option>
                  <option value="femme">Femme</option>
                  <option value="homme">Homme</option>
                  <option value="autre">Autre</option>
                </select>
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                  <ChevronDownIcon />
                </span>
              </div>
            </div>
            <div>
              <label htmlFor="dateNaissance" className={LABEL}>Date de naissance</label>
              <div className="relative">
                <input
                  id="dateNaissance"
                  type="text"
                  placeholder="jj/mm/aaaa"
                  value={form.dateNaissance}
                  onChange={update("dateNaissance")}
                  className={`${FIELD} pr-9`}
                />
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                  <CalendarIcon />
                </span>
              </div>
            </div>
          </div>

          {/* Téléphone */}
          <div>
            <label htmlFor="telephone" className={LABEL}>Téléphone</label>
            <input
              id="telephone"
              type="tel"
              placeholder="+237 XXX XXX XXX"
              value={form.telephone}
              onChange={update("telephone")}
              className={FIELD}
            />
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="sr-only">Email</label>
            <div className="relative">
              <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2">
                <MailIcon />
              </span>
              <input
                id="email"
                type="email"
                placeholder="exemple@mail.com"
                value={form.email}
                onChange={update("email")}
                className={`${FIELD} pl-10`}
              />
            </div>
          </div>

          {/* Mot de passe */}
          <div>
            <label htmlFor="motDePasse" className="sr-only">Mot de passe</label>
            <div className="relative">
              <input
                id="motDePasse"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={form.motDePasse}
                onChange={update("motDePasse")}
                className={`${FIELD} pr-10`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
                aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
              >
                <EyeIcon open={showPassword} />
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2.5 rounded-lg transition-colors"
          >
            S'inscrire
            <Link to="/connexion" className="text-blue-600 font-medium hover:underline">Se connecter</Link>
          </button>
        </form>

        {/* Login link */}
        <p className="text-center text-sm text-slate-500 mt-6">
          Déjà un compte ?{" "}
          <a href="#" className="text-blue-600 font-medium hover:underline">
            Se connecter
          </a>
        </p>
      </div>
    </div>
  );
}
