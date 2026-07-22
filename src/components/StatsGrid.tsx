/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { FileText, CheckCircle2, Wind, Activity, Apple } from 'lucide-react';
import { Contract } from '../types';

interface StatsGridProps {
  contracts: Contract[];
}

export default function StatsGrid({ contracts }: StatsGridProps) {
  const total = contracts.length;
  const activeCount = contracts.filter((c) => c.attivoSuViviopen).length;
  
  let otdCount = 0;
  let vtdCount = 0;
  let nedNpdCount = 0;

  contracts.forEach((c) => {
    if (c.tipologia.includes('NED') || c.tipologia.includes('NPD') || c.tipologia.includes('NAD')) {
      nedNpdCount++;
    } else if (c.tipologia.includes('VTD')) {
      vtdCount++;
    } else if (c.tipologia.includes('OTD') || c.tipologia.includes('OTLT')) {
      otdCount++;
    }
  });

  const stats = [
    {
      id: 'total',
      title: 'Contratti Totali',
      value: total,
      subtext: 'Caricati nel sistema',
      icon: FileText,
      color: 'from-brand-primary/10 to-brand-primary/5 text-brand-primary border-brand-primary/10',
    },
    {
      id: 'active',
      title: 'Attivi su Viviopen',
      value: activeCount,
      subtext: `${((activeCount / (total || 1)) * 100).toFixed(0)}% del totale`,
      icon: CheckCircle2,
      color: 'from-brand-accent/10 to-brand-accent/5 text-brand-accent border-brand-accent/10',
    },
    {
      id: 'otd',
      title: 'Ossigenoterapia (OTD/OTLT)',
      value: otdCount,
      subtext: `${otdCount} contratti registrati`,
      icon: Wind,
      color: 'from-brand-otd/10 to-brand-otd/5 text-brand-otd border-brand-otd/10',
    },
    {
      id: 'vtd',
      title: 'Ventiloterapia (VTD)',
      value: vtdCount,
      subtext: `${vtdCount} contratti registrati`,
      icon: Activity,
      color: 'from-brand-vtd/10 to-brand-vtd/5 text-brand-vtd border-brand-vtd/10',
    },
    {
      id: 'ned',
      title: 'Nutrizione (NED/NPD/NAD)',
      value: nedNpdCount,
      subtext: `${nedNpdCount} contratti registrati`,
      icon: Apple,
      color: 'from-brand-ned/10 to-brand-ned/5 text-brand-ned border-brand-ned/10',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            className={`p-4 bg-white rounded-xl border border-slate-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden`}
          >
            {/* Background Accent */}
            <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${stat.color} opacity-20 rounded-bl-full pointer-events-none`} />
            
            <div className="flex items-center justify-between mb-2 z-10">
              <span className="text-xs font-semibold text-slate-500 tracking-wider uppercase">
                {stat.title}
              </span>
              <div className={`p-2 rounded-lg bg-gradient-to-br ${stat.color} border z-10`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
            
            <div className="mt-2 z-10">
              <h3 className="text-2xl font-bold text-slate-800 leading-none">
                {stat.value}
              </h3>
              <p className="text-xs text-slate-400 mt-1 font-medium">
                {stat.subtext}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
