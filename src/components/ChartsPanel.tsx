/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  Legend,
  CartesianGrid
} from 'recharts';
import { BarChart3, PieChart as PieIcon, TrendingUp } from 'lucide-react';
import { Contract } from '../types';

interface ChartsPanelProps {
  contracts: Contract[];
}

export default function ChartsPanel({ contracts }: ChartsPanelProps) {
  // Compute region counts
  const regionData = useMemo(() => {
    const counts: Record<string, number> = {};
    contracts.forEach((c) => {
      counts[c.regione] = (counts[c.regione] || 0) + 1;
    });

    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [contracts]);

  // Compute service type counts
  const serviceData = useMemo(() => {
    let otd = 0;
    let vtd = 0;
    let nutrition = 0;
    let other = 0;

    contracts.forEach((c) => {
      if (c.tipologia.includes('NED') || c.tipologia.includes('NPD') || c.tipologia.includes('NAD')) {
        nutrition++;
      } else if (c.tipologia.includes('VTD')) {
        vtd++;
      } else if (c.tipologia.includes('OTD') || c.tipologia.includes('OTLT')) {
        otd++;
      } else {
        other++;
      }
    });

    return [
      ...(otd > 0 ? [{ name: 'Ossigeno (OTD/OTLT)', value: otd, color: '#8ac53e' }] : []),
      ...(vtd > 0 ? [{ name: 'Ventiloterapia (VTD)', value: vtd, color: '#4e7d14' }] : []),
      ...(nutrition > 0 ? [{ name: 'Nutrizione (NED/NPD/NAD)', value: nutrition, color: '#f39200' }] : []),
      ...(other > 0 ? [{ name: 'Altri Servizi', value: other, color: '#718096' }] : [])
    ];
  }, [contracts]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
      {/* Region Bar Chart */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm lg:col-span-7 flex flex-col justify-between">
        <div className="mb-4">
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
            <BarChart3 className="w-4.5 h-4.5 text-brand-primary" />
            Contratti Attivi per Regione
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Visualizzazione quantitativa delle attivazioni Viviopen sul territorio
          </p>
        </div>

        <div className="h-[280px] w-full">
          {regionData.length === 0 ? (
            <div className="h-full flex items-center justify-center text-slate-400 text-xs font-semibold">
              Nessun dato regionale disponibile
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={regionData}
                layout="vertical"
                margin={{ top: 5, right: 20, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                <XAxis type="number" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis
                  dataKey="name"
                  type="category"
                  stroke="#64748b"
                  fontSize={10}
                  width={110}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #f1f5f9',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
                  }}
                  labelStyle={{ fontSize: '11px', fontWeight: 'bold', color: '#1e293b' }}
                  itemStyle={{ fontSize: '10px', color: '#79b928' }}
                  formatter={(value: any) => [`${value} contratti`, 'Totale']}
                />
                <Bar
                  dataKey="value"
                  fill="#79b928" // Brand Primary
                  radius={[0, 4, 4, 0]}
                  barSize={16}
                >
                  {regionData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.name === 'Liguria' ? '#4e7d14' : '#79b928'} // Highlight Liguria with deeper green
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Service Pie Chart */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm lg:col-span-5 flex flex-col justify-between">
        <div className="mb-4">
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
            <PieIcon className="w-4.5 h-4.5 text-brand-primary" />
            Ripartizione per Linea di Servizio
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Suddivisione delle attivazioni su Viviopen per disciplina clinica
          </p>
        </div>

        <div className="h-[250px] w-full flex items-center justify-center">
          {contracts.length === 0 ? (
            <div className="text-slate-400 text-xs font-semibold">
              Nessun dato di servizio disponibile
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={serviceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {serviceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #f1f5f9',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
                  }}
                  itemStyle={{ fontSize: '11px', fontWeight: 'bold' }}
                />
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  iconType="circle"
                  iconSize={8}
                  formatter={(value) => <span className="text-[10px] text-slate-600 font-semibold">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Dynamic callout info */}
        <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 flex items-center gap-3 mt-2">
          <TrendingUp className="w-5 h-5 text-brand-accent shrink-0" />
          <p className="text-[10px] text-slate-500 leading-normal font-medium">
            Le terapie di tipo <strong>Nutrizione Domiciliare (NED/NPD)</strong> rappresentano la linea di servizio a maggior tasso di adozione digitale su Viviopen, con Liguria e Lombardia leader di volumi.
          </p>
        </div>
      </div>
    </div>
  );
}
