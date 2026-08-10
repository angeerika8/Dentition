import React, { useState } from 'react';
import {
  LayoutDashboard,
  FilePlus,
  History,
  MapPin,
  MessageSquare,
  User,
  LogOut,
  Bell,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';

export default function Dashboard() {
  const [activeMenu, setActiveMenu] = useState('Tableau de bord');

  // Liens de la barre latérale
  const navItems = [
    { name: 'Tableau de bord', icon: LayoutDashboard },
    { name: 'Profile', icon: User },
    { name: 'Nouvelle analyse', icon: FilePlus },
    { name: 'Historique', icon: History },
    { name: 'Centres de santé', icon: MapPin },
    { name: 'Chat IA', icon: MessageSquare },
    { name: 'Profil', icon: User },
  ];

  // Accès rapides
  const quickAccessItems = [
    { title: 'Nouvelle analyse', icon: FilePlus, color: 'bg-blue-50 text-blue-600' },
    { title: 'Chat IA', icon: MessageSquare, color: 'bg-blue-50 text-blue-600' },
    { title: 'Centres de santé', icon: MapPin, color: 'bg-emerald-50 text-emerald-600' },
    { title: 'Historique', icon: History, color: 'bg-rose-50 text-rose-600' },
  ];

  return (
    <div className="flex h-screen bg-slate-100 font-sans antialiased text-slate-800">
      
      {/* 1. BARRE LATÉRALE (SIDEBAR) */}
      <aside className="w-64 bg-[#0a192f] text-slate-300 flex flex-col justify-between p-4 shadow-xl">
        <div>
          {/* Logo DentAI */}
          <div className="flex items-center gap-3 px-3 py-4 mb-6">
            <div className="p-2 bg-blue-600 rounded-lg text-white">
              {/* Icône personnalisée de la dent / bouclier */}
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M12 2C8 2 5 5 5 9c0 4.5 2.5 9 4 12 1 .5 2 .5 3 0 1.5-3 4-7.5 4-12 0-4-3-7-7-7z" />
              </svg>
            </div>
            <span className="text-xl font-bold text-white tracking-wide">DentAI</span>
          </div>

          {/* Navigation Principale */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeMenu === item.name;
              return (
                <button
                  key={item.name}
                  onClick={() => setActiveMenu(item.name)}
                  className={`flex items-center gap-3.5 w-full px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30'
                      : 'hover:bg-slate-800/60 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Déconnexion */}
        <div className="pt-4 border-t border-slate-800">
          <button className="flex items-center gap-3.5 w-full px-4 py-3 rounded-xl font-medium text-sm text-slate-400 hover:bg-slate-800/60 hover:text-rose-400 transition-all">
            <LogOut className="w-5 h-5" />
            <span>Déconnexion</span>
          </button>
        </div>
      </aside>

      {/* 2. CONTENU PRINCIPAL */}
      <main className="flex-1 overflow-y-auto p-8">
        
        {/* En-tête (Header) */}
        <header className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              Bonjour, Marie <span className="animate-bounce">👋</span>
            </h1>
            <p className="text-slate-500 text-sm mt-1">
              Prenez soin de votre sourire aujourd'hui !
            </p>
          </div>

          {/* Profil et Notifications */}
          <div className="flex items-center gap-4">
            <button className="p-2.5 bg-white rounded-full text-slate-500 shadow-sm hover:shadow transition border border-slate-200/60">
              <Bell className="w-5 h-5" />
            </button>
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150"
                alt="Marie"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </header>

        {/* SECTION 1: CARTES DE STATISTIQUES */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Analyses totales */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              Analyses totales
            </p>
            <p className="text-3xl font-extrabold text-blue-600">12</p>
          </div>

          {/* Dernière analyse */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              Dernière analyse
            </p>
            <p className="text-2xl font-bold text-slate-800">15 Mai 2024</p>
          </div>

          {/* Niveau de santé */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              Niveau de santé
            </p>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-emerald-500 fill-emerald-100" />
              <span className="text-2xl font-bold text-emerald-600">Bon</span>
            </div>
          </div>
        </section>

        {/* SECTION 2: ACCÈS RAPIDE */}
        <section className="mb-8">
          <h2 className="text-lg font-bold text-slate-800 mb-4">Accès rapide</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickAccessItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <button
                  key={index}
                  className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center gap-3 hover:shadow-md transition group"
                >
                  <div className={`p-3.5 rounded-2xl ${item.color} group-hover:scale-105 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-semibold text-slate-700">
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* SECTION 3: DERNIÈRE ANALYSE */}
        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">Dernière analyse</h2>
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-5">
              {/* Image de la dent */}
              <img
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=300"
                alt="Symptôme dentaire"
                className="w-20 h-20 rounded-xl object-cover shadow-inner border border-slate-100"
              />
              
              {/* Informations du diagnostic */}
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900">Carie dentaire</h3>
                <p className="text-xs font-medium text-slate-500">
                  Confiance : <span className="font-semibold text-slate-700">95%</span>
                </p>
                <p className="text-xs text-slate-400">15 Mai 2024</p>
              </div>
            </div>

            {/* Bouton Voir le rapport */}
            <button className="flex items-center gap-2 px-5 py-2.5 text-blue-600 bg-blue-50/60 hover:bg-blue-100 font-semibold text-sm rounded-xl transition border border-blue-100">
              Voir le rapport
            </button>
          </div>
        </section>

      </main>
    </div>
  );
}