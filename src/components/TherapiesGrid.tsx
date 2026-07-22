/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Wind, 
  Activity, 
  Moon, 
  Cloud, 
  Home, 
  HandHeart, 
  Accessibility, 
  Apple, 
  ArrowRight,
  Check
} from 'lucide-react';
import { Contract } from '../types';

interface TherapyInfo {
  id: string;
  title: string;
  icon: React.ComponentType<any>;
  color: string; // Tailwind primary color class for borders/rings
  textColor: string; // Tailwind text color class
  bgColor: string; // Tailwind bg color class
  glowColor: string; // Hex/Tailwind gradient or shadow styling
  description: string;
  matchFn: (c: Contract) => boolean;
}

interface TherapiesGridProps {
  contracts: Contract[];
  selectedTherapy: string;
  onSelectTherapy: (therapyId: string) => void;
}

export default function TherapiesGrid({ 
  contracts, 
  selectedTherapy, 
  onSelectTherapy 
}: TherapiesGridProps) {

  const therapies: TherapyInfo[] = [
    {
      id: 'OTD',
      title: 'Ossigenoterapia',
      icon: Wind,
      color: 'border-[#5edcc3] ring-[#5edcc3]/20',
      textColor: 'text-[#00c4b4]',
      bgColor: 'bg-[#5edcc3]/5 hover:bg-[#5edcc3]/10',
      glowColor: 'shadow-[#5edcc3]/10',
      description: 'Gestione dell\'ossigeno gassoso e liquido domiciliare.',
      matchFn: (c) => c.tipologia.includes('OTD') || c.tipologia.includes('OTLT'),
    },
    {
      id: 'VTD',
      title: 'Ventiloterapia',
      icon: Activity,
      color: 'border-[#4e7d14] ring-[#4e7d14]/20',
      textColor: 'text-[#4e7d14]',
      bgColor: 'bg-[#4e7d14]/5 hover:bg-[#4e7d14]/10',
      glowColor: 'shadow-[#4e7d14]/10',
      description: 'Ventilazione meccanica e assistenti alla tosse.',
      matchFn: (c) => c.tipologia.includes('VTD'),
    },
    {
      id: 'SONNO',
      title: 'Disturbi respiratori del sonno',
      icon: Moon,
      color: 'border-[#7c3aed] ring-[#7c3aed]/20',
      textColor: 'text-[#7c3aed]',
      bgColor: 'bg-[#7c3aed]/5 hover:bg-[#7c3aed]/10',
      glowColor: 'shadow-[#7c3aed]/10',
      description: 'CPAP, AutoCPAP e monitoraggi per apnee notturne.',
      matchFn: (c) => c.tipologia.includes('SONNO') || c.nome.toLowerCase().includes('sonno') || (c.note || '').toLowerCase().includes('polisonno') || (c.note || '').toLowerCase().includes('apne'),
    },
    {
      id: 'AEROSOL',
      title: 'Aerosolterapia',
      icon: Cloud,
      color: 'border-[#79b928] ring-[#79b928]/20',
      textColor: 'text-[#79b928]',
      bgColor: 'bg-[#79b928]/5 hover:bg-[#79b928]/10',
      glowColor: 'shadow-[#79b928]/10',
      description: 'Nebulizzatori e farmaci inalatori.',
      matchFn: (c) => c.tipologia.includes('AEROSOL') || c.nome.toLowerCase().includes('aerosol') || (c.note || '').toLowerCase().includes('aerosol'),
    },
    {
      id: 'TELEMEDICINA',
      title: 'Telemedicina',
      icon: Home,
      color: 'border-[#ec4899] ring-[#ec4899]/20',
      textColor: 'text-[#ec4899]',
      bgColor: 'bg-[#ec4899]/5 hover:bg-[#ec4899]/10',
      glowColor: 'shadow-[#ec4899]/10',
      description: 'Telemonitoraggio e televisite dei parametri vitali.',
      matchFn: (c) => c.tipologia.includes('TELEMEDICINA') || c.nome.toLowerCase().includes('telemed') || (c.note || '').toLowerCase().includes('telemonit'),
    },
    {
      id: 'ASSISTENZA',
      title: 'Assistenza Sanitaria Domiciliare',
      icon: HandHeart,
      color: 'border-[#f97316] ring-[#f97316]/20',
      textColor: 'text-[#f97316]',
      bgColor: 'bg-[#f97316]/5 hover:bg-[#f97316]/10',
      glowColor: 'shadow-[#f97316]/10',
      description: 'Supporto infermieristico e medico specialistico a casa.',
      matchFn: (c) => c.tipologia.includes('ASSISTENZA') || c.nome.toLowerCase().includes('assistenza'),
    },
    {
      id: 'AUSILI',
      title: 'Ausili Sanitari',
      icon: Accessibility,
      color: 'border-[#0ea5e9] ring-[#0ea5e9]/20',
      textColor: 'text-[#0ea5e9]',
      bgColor: 'bg-[#0ea5e9]/5 hover:bg-[#0ea5e9]/10',
      glowColor: 'shadow-[#0ea5e9]/10',
      description: 'Letti, carrozzine e dispositivi ortopedici.',
      matchFn: (c) => c.tipologia.includes('AUSILI') || c.nome.toLowerCase().includes('ausili') || (c.note || '').toLowerCase().includes('ausilio'),
    },
    {
      id: 'NED',
      title: 'Nutrizione Artificiale',
      icon: Apple,
      color: 'border-[#eab308] ring-[#eab308]/20',
      textColor: 'text-[#eab308]',
      bgColor: 'bg-[#eab308]/5 hover:bg-[#eab308]/10',
      glowColor: 'shadow-[#eab308]/10',
      description: 'Nutrizione enterale e parenterale domiciliare.',
      matchFn: (c) => c.tipologia.includes('NED') || c.tipologia.includes('NPD') || c.tipologia.includes('NAD'),
    },
  ];

  // Filter out therapies for which there are no sheets/contracts
  const activeTherapies = therapies.filter((t) => contracts.some(t.matchFn));

  const handleCardClick = (therapyId: string) => {
    if (selectedTherapy === therapyId) {
      onSelectTherapy('all'); // Clear filter on re-click
    } else {
      onSelectTherapy(therapyId);
    }
  };

  const getGridColsClass = (count: number) => {
    if (count === 1) return 'lg:grid-cols-1';
    if (count === 2) return 'lg:grid-cols-2';
    if (count === 3) return 'lg:grid-cols-3';
    if (count === 4) return 'lg:grid-cols-4';
    if (count === 5) return 'lg:grid-cols-5';
    if (count === 6) return 'lg:grid-cols-6';
    if (count === 7) return 'lg:grid-cols-7';
    return 'lg:grid-cols-8';
  };

  const getSmGridColsClass = (count: number) => {
    if (count === 1) return 'sm:grid-cols-1';
    if (count === 2) return 'sm:grid-cols-2';
    if (count === 3) return 'sm:grid-cols-3';
    return 'sm:grid-cols-4';
  };

  return (
    <div className="space-y-3">
      {/* Header of the section */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold text-brand-primary uppercase tracking-wider block">Portfolio Servizi</span>
          <h3 className="text-xs font-bold text-slate-400">
            Seleziona una terapia per filtrare istantaneamente i contratti e le statistiche
          </h3>
        </div>
        {selectedTherapy !== 'all' && (
          <button
            onClick={() => onSelectTherapy('all')}
            className="text-[11px] font-semibold text-brand-accent hover:underline flex items-center gap-1 cursor-pointer"
          >
            Azzera Filtro Terapia
          </button>
        )}
      </div>

      {/* Grid of beautiful cards */}
      <div className={`grid grid-cols-2 ${getSmGridColsClass(activeTherapies.length)} ${getGridColsClass(activeTherapies.length)} gap-4`}>
        {activeTherapies.map((t) => {
          const IconComponent = t.icon;
          const isSelected = selectedTherapy === t.id;
          
          // Calculate count of contracts matching this therapy
          const count = contracts.filter(t.matchFn).length;

          return (
            <motion.div
              key={t.id}
              onClick={() => handleCardClick(t.id)}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`bg-white rounded-2xl p-5 border shadow-sm flex flex-col items-center justify-between text-center cursor-pointer select-none transition-all duration-200 relative ${
                isSelected 
                  ? `border-2 ${t.color} ring-4 ${t.color} bg-slate-50/40 shadow-md`
                  : 'border-slate-100 hover:border-slate-200 hover:shadow-md'
              }`}
            >
              {/* Checkmark indicator if selected */}
              {isSelected && (
                <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-brand-accent flex items-center justify-center shadow-sm">
                  <Check className="w-2.5 h-2.5 text-white stroke-[3.5]" />
                </div>
              )}

              {/* Number Badge inside Card */}
              <div className="absolute top-2 left-2 px-1.5 py-0.2 rounded bg-slate-50 border border-slate-100 text-[8px] font-bold text-slate-400">
                {count} {count === 1 ? 'Scheda' : 'Schede'}
              </div>

              {/* Icon Container */}
              <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-4 transition-all duration-300 ${t.bgColor} ${isSelected ? 'scale-105' : ''}`}>
                <IconComponent className={`w-7 h-7 ${t.textColor} stroke-[1.8]`} />
              </div>

              {/* Title */}
              <div className="flex-1 flex items-center justify-center">
                <h4 className="text-[11px] font-extrabold text-slate-800 tracking-tight leading-snug line-clamp-2 max-w-[110px]">
                  {t.title}
                </h4>
              </div>

              {/* Scopri di più Link / Status */}
              <div className={`mt-4 flex items-center gap-1.5 text-[9px] font-bold transition-all ${
                isSelected ? 'text-brand-accent' : 'text-brand-accent/80 group-hover:text-brand-accent'
              }`}>
                <span>Scopri di più</span>
                <ArrowRight className="w-2.5 h-2.5" />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
