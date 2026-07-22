/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  MapPin, 
  Tag, 
  FileCheck2, 
  Settings2, 
  Edit2, 
  Trash2, 
  SlidersHorizontal, 
  Sparkles, 
  X, 
  AlertCircle,
  ToggleLeft,
  ToggleRight,
  ExternalLink
} from 'lucide-react';
import { Contract, ServiceType } from '../types';
import { getTherapyDetails } from './InteractiveMap';

interface ContractListProps {
  contracts: Contract[];
  onToggleViviopen: (id: string) => void;
  onEditContract: (contract: Contract) => void;
  onDeleteContract: (id: string) => void;
  selectedRegion: string;
  onSelectRegion: (region: string) => void;
}

export default function ContractList({
  contracts,
  onToggleViviopen,
  onEditContract,
  onDeleteContract,
  selectedRegion,
  onSelectRegion,
}: ContractListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [viviopenFilter, setViviopenFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [areaFilter, setAreaFilter] = useState<string>('all');

  // Available service types for filtering
  const allTypes: { label: string; value: string }[] = [
    { label: 'Tutti i Servizi', value: 'all' },
    { label: 'Ossigenoterapia (OTD/OTLT)', value: 'OTD' },
    { label: 'Ventiloterapia (VTD)', value: 'VTD' },
    { label: 'Nutrizione (NED/NPD/NAD)', value: 'NED' },
    { label: 'Sonno (OSA)', value: 'SONNO' },
    { label: 'Aerosolterapia', value: 'AEROSOL' },
    { label: 'Telemedicina', value: 'TELEMEDICINA' },
    { label: 'Assistenza Domiciliare', value: 'ASSISTENZA' },
    { label: 'Ausili Sanitari', value: 'AUSILI' },
  ].filter(t => {
    if (t.value === 'all') return true;
    return contracts.some(c => {
      if (t.value === 'NED') {
        return c.tipologia.includes('NED') || c.tipologia.includes('NPD') || c.tipologia.includes('NAD');
      }
      if (t.value === 'OTD') {
        return c.tipologia.includes('OTD') || c.tipologia.includes('OTLT');
      }
      if (t.value === 'SONNO') {
        return c.tipologia.includes('SONNO') || c.nome.toLowerCase().includes('sonno') || (c.note || '').toLowerCase().includes('polisonno') || (c.note || '').toLowerCase().includes('apne');
      }
      if (t.value === 'AEROSOL') {
        return c.tipologia.includes('AEROSOL') || c.nome.toLowerCase().includes('aerosol') || (c.note || '').toLowerCase().includes('aerosol');
      }
      if (t.value === 'TELEMEDICINA') {
        return c.tipologia.includes('TELEMEDICINA') || c.nome.toLowerCase().includes('telemed') || (c.note || '').toLowerCase().includes('telemonit');
      }
      if (t.value === 'ASSISTENZA') {
        return c.tipologia.includes('ASSISTENZA') || c.nome.toLowerCase().includes('assistenza');
      }
      if (t.value === 'AUSILI') {
        return c.tipologia.includes('AUSILI') || c.nome.toLowerCase().includes('ausili') || (c.note || '').toLowerCase().includes('ausilio');
      }
      return c.tipologia.includes(t.value as any);
    });
  });

  // Filter logic
  const filteredContracts = contracts.filter((c) => {
    // Search match
    const searchMatch =
      c.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.codice.includes(searchTerm) ||
      c.ente.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.citta.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.schedaPrescrittiva.toLowerCase().includes(searchTerm.toLowerCase());

    // Region match
    const regionMatch = selectedRegion ? c.regione === selectedRegion : true;

    // Area match
    const areaMatch = areaFilter === 'all' ? true : c.area === areaFilter;

    // Type match
    let typeMatch = true;
    if (selectedType !== 'all') {
      if (selectedType === 'NED') {
        typeMatch = c.tipologia.includes('NED') || c.tipologia.includes('NPD') || c.tipologia.includes('NAD');
      } else if (selectedType === 'OTD') {
        typeMatch = c.tipologia.includes('OTD') || c.tipologia.includes('OTLT');
      } else if (selectedType === 'SONNO') {
        typeMatch = c.tipologia.includes('SONNO') || c.nome.toLowerCase().includes('sonno') || (c.note || '').toLowerCase().includes('polisonno') || (c.note || '').toLowerCase().includes('apne');
      } else if (selectedType === 'AEROSOL') {
        typeMatch = c.tipologia.includes('AEROSOL') || c.nome.toLowerCase().includes('aerosol') || (c.note || '').toLowerCase().includes('aerosol');
      } else if (selectedType === 'TELEMEDICINA') {
        typeMatch = c.tipologia.includes('TELEMEDICINA') || c.nome.toLowerCase().includes('telemed') || (c.note || '').toLowerCase().includes('telemonit');
      } else if (selectedType === 'ASSISTENZA') {
        typeMatch = c.tipologia.includes('ASSISTENZA') || c.nome.toLowerCase().includes('assistenza');
      } else if (selectedType === 'AUSILI') {
        typeMatch = c.tipologia.includes('AUSILI') || c.nome.toLowerCase().includes('ausili') || (c.note || '').toLowerCase().includes('ausilio');
      } else {
        typeMatch = c.tipologia.includes(selectedType as any);
      }
    }

    // Viviopen active match
    let activeMatch = true;
    if (viviopenFilter === 'active') {
      activeMatch = c.attivoSuViviopen === true;
    } else if (viviopenFilter === 'inactive') {
      activeMatch = c.attivoSuViviopen === false;
    }

    return searchMatch && regionMatch && areaMatch && typeMatch && activeMatch;
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
      {/* Filters Title & Counter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-brand-primary" />
            Database Contratti e Schede Prescrittive
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Filtra, ricerca e gestisci le integrazioni della piattaforma prescrittiva
          </p>
        </div>
        <span className="text-xs font-semibold px-3 py-1.5 bg-slate-50 text-slate-600 rounded-full border border-slate-100 self-start md:self-auto">
          Risultati trovati:{' '}
          <strong className="text-brand-primary font-bold">{filteredContracts.length}</strong> su{' '}
          {contracts.length}
        </span>
      </div>

      {/* FILTER CONTROLS BAR */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 mb-6 bg-slate-50/50 p-4 rounded-xl border border-slate-100">
        {/* Search Input */}
        <div className="relative md:col-span-4">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Cerca per codice, ASL, città, scheda..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white text-xs text-slate-800 pl-9 pr-4 py-2.5 rounded-lg border border-slate-200 focus:border-brand-primary focus:outline-none transition-all placeholder-slate-400 font-medium"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Area Filter */}
        <div className="md:col-span-2">
          <select
            value={areaFilter}
            onChange={(e) => setAreaFilter(e.target.value)}
            className="w-full bg-white text-xs text-slate-700 px-3 py-2.5 rounded-lg border border-slate-200 focus:border-brand-primary focus:outline-none transition-all font-semibold cursor-pointer"
          >
            <option value="all">Tutte le Aree</option>
            <option value="DVNO AREA NORD">DVNO Area Nord</option>
            <option value="DVCN AREA CENTRO">DVCN Area Centro</option>
            <option value="DVCS AREA SUD">DVCS Area Sud</option>
            <option value="ALTRE AREE">Consociate</option>
          </select>
        </div>

        {/* Service Type Filter */}
        <div className="md:col-span-2">
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="w-full bg-white text-xs text-slate-700 px-3 py-2.5 rounded-lg border border-slate-200 focus:border-brand-primary focus:outline-none transition-all font-semibold cursor-pointer"
          >
            {allTypes.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        {/* Viviopen Status Filter */}
        <div className="md:col-span-2">
          <select
            value={viviopenFilter}
            onChange={(e) => setViviopenFilter(e.target.value as any)}
            className="w-full bg-white text-xs text-slate-700 px-3 py-2.5 rounded-lg border border-slate-200 focus:border-brand-primary focus:outline-none transition-all font-semibold cursor-pointer"
          >
            <option value="all">Tutti gli Stati</option>
            <option value="active">Attivo su Viviopen</option>
            <option value="inactive">Non ancora attivo</option>
          </select>
        </div>

        {/* Active Region Quick Filter Tag */}
        <div className="md:col-span-2 flex items-center justify-end">
          {selectedRegion ? (
            <div className="flex items-center justify-between w-full bg-brand-primary/10 border border-brand-primary/20 text-[11px] font-bold text-brand-primary px-3 py-2 rounded-lg">
              <span className="truncate">{selectedRegion}</span>
              <button
                onClick={() => onSelectRegion('')}
                className="hover:bg-brand-primary/20 p-0.5 rounded transition-colors ml-1"
                title="Rimuovi filtro regione"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="text-[11px] font-semibold text-slate-400 text-right w-full py-2 pr-1 select-none">
              Tutte le Regioni
            </div>
          )}
        </div>
      </div>

      {/* CONTRACT LIST TABLE / CARDS */}
      {filteredContracts.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 bg-slate-50/50 rounded-xl border border-slate-100 text-center">
          <AlertCircle className="w-10 h-10 text-slate-300 mb-3" />
          <h4 className="text-sm font-bold text-slate-700 mb-1">Nessun contratto trovato</h4>
          <p className="text-xs text-slate-400 max-w-xs">
            Prova a regolare i termini di ricerca o rimuovi i filtri impostati.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto border border-slate-100 rounded-xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="py-3 px-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Codice</th>
                <th className="py-3 px-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Contratto / ASL</th>
                <th className="py-3 px-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Regione & Città</th>
                <th className="py-3 px-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Area</th>
                <th className="py-3 px-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Tipologia</th>
                <th className="py-3 px-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Scheda Prescrittiva</th>
                <th className="py-3 px-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Viviopen</th>
                <th className="py-3 px-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Azioni</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredContracts.map((contract) => (
                <tr 
                  key={contract.id} 
                  className={`hover:bg-slate-50/50 transition-colors ${
                    !contract.attivoSuViviopen ? 'bg-slate-50/10' : ''
                  }`}
                >
                  {/* Codice */}
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span className="text-xs font-mono font-bold text-slate-800 bg-slate-100 border border-slate-200 px-2 py-1 rounded">
                      {contract.codice}
                    </span>
                  </td>

                  {/* Contratto / ASL */}
                  <td className="py-4 px-4">
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-800 leading-snug">
                        {contract.nome}
                      </span>
                      <span className="text-[10px] font-medium text-slate-400 mt-0.5 flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-brand-primary" /> {contract.ente}
                      </span>
                    </div>
                  </td>

                  {/* Regione & Citta */}
                  <td className="py-4 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{contract.regione}</span>
                      <span className="text-[10px] text-slate-400 font-medium">({contract.citta})</span>
                    </div>
                  </td>

                  {/* Area */}
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${
                      contract.area === 'DVNO AREA NORD'
                        ? 'bg-rose-100/80 text-rose-900 border border-rose-200/50'
                        : contract.area === 'DVCN AREA CENTRO'
                        ? 'bg-amber-100/80 text-amber-900 border border-amber-200/50'
                        : contract.area === 'DVCS AREA SUD'
                        ? 'bg-emerald-100/80 text-emerald-900 border border-emerald-200/50'
                        : 'bg-slate-100 text-slate-800 border border-slate-200'
                     }`}>
                      {contract.area === 'DVNO AREA NORD'
                        ? 'DVNO NORD'
                        : contract.area === 'DVCN AREA CENTRO'
                        ? 'DVCN CENTRO'
                        : contract.area === 'DVCS AREA SUD'
                        ? 'DVCS SUD'
                        : 'CONSOCIATE'}
                    </span>
                  </td>

                  {/* Tipologia */}
                  <td className="py-4 px-4">
                    <div className="flex flex-wrap gap-1">
                      {contract.tipologia.map((t) => {
                        const details = getTherapyDetails(t);
                        const Icon = details.icon;
                        return (
                          <span
                            key={t}
                            className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1 border ${details.colorClass}`}
                          >
                            <Icon className="w-2.5 h-2.5" />
                            {t}
                          </span>
                        );
                      })}
                    </div>
                  </td>

                  {/* Scheda Prescrittiva */}
                  <td className="py-4 px-4">
                    <div className="flex flex-col max-w-[200px]">
                      <span className="text-xs text-slate-600 font-medium truncate" title={contract.schedaPrescrittiva}>
                        {contract.schedaPrescrittiva}
                      </span>
                      {contract.note && (
                        <span className="text-[10px] text-slate-400 italic mt-0.5 truncate" title={contract.note}>
                          {contract.note}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Viviopen Toggle */}
                  <td className="py-4 px-4 text-center whitespace-nowrap">
                    <button
                      onClick={() => onToggleViviopen(contract.id)}
                      className="inline-flex items-center justify-center cursor-pointer select-none focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary rounded-md transition-all"
                      title={contract.attivoSuViviopen ? 'Disattiva da Viviopen' : 'Attiva su Viviopen'}
                    >
                      {contract.attivoSuViviopen ? (
                        <div className="flex items-center gap-1.5 bg-brand-accent/10 text-brand-accent border border-brand-accent/20 px-2.5 py-1 rounded-full text-[11px] font-bold">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
                          ATTIVO
                          <ToggleRight className="w-5 h-5 text-brand-accent ml-0.5" />
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 bg-slate-100 text-slate-500 border border-slate-200 px-2.5 py-1 rounded-full text-[11px] font-bold">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                          INATTIVO
                          <ToggleLeft className="w-5 h-5 text-slate-400 ml-0.5" />
                        </div>
                      )}
                    </button>
                  </td>

                  {/* Azioni */}
                  <td className="py-4 px-4 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => onEditContract(contract)}
                        className="p-1.5 text-slate-500 hover:text-brand-primary hover:bg-brand-primary/10 rounded-lg transition-colors border border-transparent hover:border-brand-primary/20"
                        title="Modifica scheda"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDeleteContract(contract.id)}
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-transparent hover:border-red-100"
                        title="Rimuovi contratto"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
