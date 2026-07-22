/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Info, Layers, RefreshCw, Star, Wind, Activity, Apple, FileText, Moon, Cloud, Home, HandHeart, Accessibility } from 'lucide-react';
import { geoMercator, geoPath } from 'd3';
import { Contract, RegionInfo } from '../types';
import { REGIONS } from '../data/contracts';

interface InteractiveMapProps {
  contracts: Contract[];
  selectedRegion: string;
  onSelectRegion: (region: string) => void;
  selectedContract: Contract | null;
  onSelectContract: (contract: Contract | null) => void;
}

// Map GeoJSON region names to local contract region names
const getMatchedRegionName = (geoName: string) => {
  if (!geoName) return '';
  const name = geoName.toLowerCase();
  if (name.includes("valle d'aosta") || name.includes('aoste')) return "Valle d'Aosta";
  if (name.includes('trentino') || name.includes('alto adige') || name.includes('südtirol')) return 'Trentino-Alto Adige';
  if (name.includes('friuli')) return 'Friuli-Venezia Giulia';
  if (name.includes('emilia') || name.includes('romagna')) return 'Emilia-Romagna';
  if (name.includes('sicilia')) return 'Sicilia';
  if (name.includes('sardegna')) return 'Sardegna';
  if (name.includes('puglia')) return 'Puglia';
  const found = REGIONS.find(r => r.nome.toLowerCase().includes(name) || name.includes(r.nome.toLowerCase()));
  if (found) return found.nome;
  return geoName;
};

export function getTherapyDetails(t: string) {
  const code = t.toUpperCase();
  if (code === 'OTD' || code === 'OTLT') {
    return {
      label: 'Ossigenoterapia (OTD/OTLT)',
      icon: Wind,
      colorClass: 'bg-[#5edcc3]/10 text-[#00c4b4] border-[#5edcc3]/20',
      iconColor: 'text-[#00c4b4]',
    };
  }
  if (code === 'VTD') {
    return {
      label: 'Ventiloterapia (VTD)',
      icon: Activity,
      colorClass: 'bg-[#005596]/10 text-[#005596] border-[#005596]/20',
      iconColor: 'text-[#005596]',
    };
  }
  if (code === 'SONNO') {
    return {
      label: 'Sonno (OSA)',
      icon: Moon,
      colorClass: 'bg-[#7c3aed]/10 text-[#7c3aed] border-[#7c3aed]/20',
      iconColor: 'text-[#7c3aed]',
    };
  }
  if (code === 'AEROSOL') {
    return {
      label: 'Aerosolterapia',
      icon: Cloud,
      colorClass: 'bg-[#79b928]/10 text-[#79b928] border-[#79b928]/20',
      iconColor: 'text-[#79b928]',
    };
  }
  if (code === 'TELEMEDICINA') {
    return {
      label: 'Telemedicina',
      icon: Home,
      colorClass: 'bg-[#ec4899]/10 text-[#ec4899] border-[#ec4899]/20',
      iconColor: 'text-[#ec4899]',
    };
  }
  if (code === 'ASSISTENZA') {
    return {
      label: 'Assistenza',
      icon: HandHeart,
      colorClass: 'bg-[#f97316]/10 text-[#f97316] border-[#f97316]/20',
      iconColor: 'text-[#f97316]',
    };
  }
  if (code === 'AUSILI') {
    return {
      label: 'Ausili Sanitari',
      icon: Accessibility,
      colorClass: 'bg-[#0ea5e9]/10 text-[#0ea5e9] border-[#0ea5e9]/20',
      iconColor: 'text-[#0ea5e9]',
    };
  }
  if (code === 'NED' || code === 'NPD' || code === 'NAD') {
    return {
      label: 'Nutrizione Artificiale (NED/NPD/NAD)',
      icon: Apple,
      colorClass: 'bg-[#eab308]/10 text-[#eab308] border-[#eab308]/20',
      iconColor: 'text-[#eab308]',
    };
  }
  return {
    label: t,
    icon: FileText,
    colorClass: 'bg-slate-100 text-slate-600 border-slate-200',
    iconColor: 'text-slate-500',
  };
}

export default function InteractiveMap({
  contracts,
  selectedRegion,
  onSelectRegion,
  selectedContract,
  onSelectContract,
}: InteractiveMapProps) {
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);
  const [hoveredPin, setHoveredPin] = useState<Contract | null>(null);
  const [geoData, setGeoData] = useState<any>(null);
  const [loadingMap, setLoadingMap] = useState<boolean>(true);

  // Fetch Italy regional GeoJSON on mount
  useEffect(() => {
    fetch('https://raw.githubusercontent.com/openpolis/geojson-italy/master/geojson/limits_IT_regions.geojson')
      .then((res) => {
        if (!res.ok) throw new Error('CORS/Network error');
        return res.json();
      })
      .then((data) => {
        setGeoData(data);
        setLoadingMap(false);
      })
      .catch((err) => {
        console.error('Error loading Italy GeoJSON map:', err);
        setLoadingMap(false);
      });
  }, []);

  // Set up the projection to fit Italy into a responsive viewport
  const projection = useMemo(() => {
    if (!geoData) return null;
    // Fit Italy to the 380x500 viewport with elegant padding
    return geoMercator().fitExtent([[15, 15], [365, 485]], geoData);
  }, [geoData]);

  const pathGenerator = useMemo(() => {
    if (!projection) return null;
    return geoPath().projection(projection);
  }, [projection]);

  // Translate Lat/Lon to SVG coords
  const getCoords = (lat: number, lon: number) => {
    if (projection) {
      const coords = projection([lon, lat]); // D3 uses [lon, lat]
      if (coords) {
        return { x: coords[0], y: coords[1] };
      }
    }
    // Static mathematical fallback if GeoJSON hasn't loaded
    const width = 340;
    const height = 480;
    const x = ((lon - 6.2) / 13.3) * width + 30;
    const y = (1 - (lat - 35.2) / 12.0) * height + 15;
    return { x, y };
  };

  // Group contracts by region for stats
  const contractsByRegion = useMemo(() => {
    const counts: Record<string, number> = {};
    contracts.forEach((c) => {
      counts[c.regione] = (counts[c.regione] || 0) + 1;
    });
    return counts;
  }, [contracts]);

  // Calculate region status: has contracts, all active
  const regionStatus = useMemo(() => {
    const status: Record<string, { hasContracts: boolean; allActive: boolean }> = {};
    REGIONS.forEach((r) => {
      const regionContracts = contracts.filter((c) => c.regione === r.nome);
      const hasContracts = regionContracts.length > 0;
      const allActive = hasContracts && regionContracts.every((c) => c.attivoSuViviopen);
      status[r.nome] = { hasContracts, allActive };
    });
    return status;
  }, [contracts]);

  // Sorted regions by contract count
  const activeRegions = useMemo(() => {
    return REGIONS.map((r) => ({
      ...r,
      count: contractsByRegion[r.nome] || 0,
    })).sort((a, b) => b.count - a.count);
  }, [contractsByRegion]);

  // Handle click on pin
  const handlePinClick = (contract: Contract) => {
    if (selectedContract && selectedContract.id === contract.id) {
      onSelectContract(null);
    } else {
      onSelectContract(contract);
      onSelectRegion(contract.regione);
    }
  };

  if (loadingMap) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col lg:flex-row gap-6 min-h-[550px]">
        {/* Loading Left Map Area */}
        <div className="flex-1 flex flex-col items-center justify-center relative bg-slate-50/50 rounded-xl p-4 overflow-hidden border border-slate-100 min-h-[500px]">
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="w-12 h-12 border-4 border-brand-primary/20 border-t-brand-primary rounded-full animate-spin" />
            <div>
              <h4 className="text-sm font-bold text-slate-700">Caricamento mappa interattiva...</h4>
              <p className="text-xs text-slate-400 mt-1">Caricamento confini e dati territoriali Vivisol</p>
            </div>
          </div>
        </div>

        {/* Loading Sidebar Area */}
        <div className="w-full lg:w-80 flex flex-col justify-center items-center bg-slate-50/30 rounded-xl p-5 border border-slate-100 animate-pulse">
          <div className="w-full h-8 bg-slate-100 rounded-lg mb-4" />
          <div className="space-y-3 w-full">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-10 bg-slate-100 rounded-lg w-full" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col lg:flex-row gap-6">
      {/* Map visualization */}
      <div className="flex-1 flex flex-col items-center justify-center relative bg-slate-50/40 rounded-xl p-4 overflow-hidden border border-slate-100 min-h-[520px]">
        {/* Map Header Controls */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-1">
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-brand-primary" />
            Cartografia Politica Regionale
          </h3>
          <p className="text-xs text-slate-400">
            Seleziona una regione o clicca sui pin delle terapie
          </p>
        </div>

        {selectedRegion && (
          <button
            onClick={() => {
              onSelectRegion('');
              onSelectContract(null);
            }}
            className="absolute top-4 right-4 z-10 flex items-center gap-1.5 text-xs font-semibold bg-white text-slate-600 hover:text-brand-primary border border-slate-200 shadow-sm px-2.5 py-1.5 rounded-lg transition-all hover:border-brand-primary/30"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset Filtro ({selectedRegion})
          </button>
        )}

        {/* The SVG Interactive Map */}
        <div className="w-full max-w-[390px] h-[510px] relative mt-4">
          <svg
            viewBox="0 0 380 500"
            className="w-full h-full select-none"
            style={{ filter: 'drop-shadow(0px 8px 16px rgba(15, 23, 42, 0.04))' }}
          >
            {/* GEOGRAPHIC REGIONAL PATHS */}
            <g>
              {geoData && pathGenerator && geoData.features.map((feature: any, idx: number) => {
                const geoName = feature.properties.reg_name || '';
                const rName = getMatchedRegionName(geoName);
                const r = REGIONS.find((reg) => reg.nome === rName);
                const rCode = r?.codice || '';

                const isSelected = selectedRegion === rName;
                const isHovered = hoveredRegion === rName;
                const { hasContracts, allActive } = regionStatus[rName] || { hasContracts: false, allActive: false };

                const pathD = pathGenerator(feature) || '';
                const centroid = pathGenerator.centroid(feature);
                const [cx, cy] = centroid && !isNaN(centroid[0]) && !isNaN(centroid[1]) ? centroid : [0, 0];

                // Determine styling based on Vivisol theme colors
                let fillClass = '';
                if (hasContracts) {
                  if (allActive) {
                    fillClass = isSelected || isHovered
                      ? 'fill-brand-accent/25 stroke-brand-accent stroke-[2]'
                      : 'fill-brand-accent/10 hover:fill-brand-accent/20 stroke-brand-accent/40 stroke-1';
                  } else {
                    fillClass = isSelected || isHovered
                      ? 'fill-amber-500/25 stroke-amber-500 stroke-[2]'
                      : 'fill-amber-500/10 hover:fill-amber-500/20 stroke-amber-500/40 stroke-1';
                  }
                } else {
                  fillClass = isSelected || isHovered
                    ? 'fill-red-500/25 stroke-red-500 stroke-[2]'
                    : 'fill-red-50 hover:fill-red-100/70 stroke-red-200 stroke-[0.75]';
                }

                return (
                  <g
                    key={feature.id || idx}
                    className="cursor-pointer transition-all duration-300"
                    onClick={() => {
                      onSelectRegion(isSelected ? '' : rName);
                      onSelectContract(null);
                    }}
                    onMouseEnter={() => setHoveredRegion(rName)}
                    onMouseLeave={() => setHoveredRegion(null)}
                  >
                    {/* Region Path */}
                    <path
                      d={pathD}
                      className={`transition-all duration-300 ${fillClass}`}
                    />

                    {/* Region Code Label at Centroid */}
                    {cx > 0 && cy > 0 && (
                      <text
                        x={cx}
                        y={cy}
                        textAnchor="middle"
                        dominantBaseline="central"
                        className={`text-[8px] font-bold tracking-wider pointer-events-none transition-all duration-300 ${
                          isSelected || isHovered
                            ? 'fill-slate-800 font-black'
                            : hasContracts
                            ? allActive
                              ? 'fill-[#4f8313] font-extrabold'
                              : 'fill-amber-700 font-extrabold'
                            : 'fill-red-600 font-extrabold'
                        }`}
                      >
                        {rCode}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>

            {/* ACTIVE CONTRACT PINS DISPLAYED ON TOP OF REGIONS */}
            <g>
              {contracts.map((contract) => {
                const { x, y } = getCoords(contract.lat, contract.lon);
                const isActiveFilter = selectedRegion ? contract.regione === selectedRegion : true;
                const isSelected = selectedContract?.id === contract.id;

                // Color pins based on whether the contract is active or inactive
                const pinColorClass = contract.attivoSuViviopen
                  ? 'fill-emerald-500 stroke-emerald-500' // Green for active
                  : 'fill-amber-500 stroke-amber-500';   // Yellow/Amber for inactive

                return (
                  <g
                    key={contract.id}
                    className="cursor-pointer"
                    onClick={() => handlePinClick(contract)}
                    onMouseEnter={() => {
                      setHoveredPin(contract);
                      setHoveredRegion(contract.regione);
                    }}
                    onMouseLeave={() => {
                      setHoveredPin(null);
                      setHoveredRegion(null);
                    }}
                  >
                    {/* Solid core pinpoint (No expanding/pulsing animation effects) */}
                    <circle
                      cx={x}
                      cy={y}
                      r={isSelected ? 6 : 4}
                      className={`transition-all duration-300 stroke-white ${
                        isSelected ? 'stroke-2 shadow-md' : 'stroke-[1.2]'
                      } ${isActiveFilter ? pinColorClass : 'fill-slate-300 stroke-slate-100 opacity-40'}`}
                    />
                  </g>
                );
              })}
            </g>
          </svg>

          {/* Map Legend */}
          <div className="absolute bottom-4 right-4 z-10 bg-white/95 backdrop-blur-sm p-3 rounded-xl border border-slate-100 shadow-md flex flex-col gap-2 text-[9px] font-bold text-slate-600">
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider border-b border-slate-100 pb-1">
              Legenda Regioni
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-brand-accent/20 border border-brand-accent/50" />
              <span>Solo Schede Attive (Verde)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-amber-500/20 border border-amber-500/50" />
              <span>Schede Inattive Presenti (Giallo)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-red-500/20 border border-red-500/50" />
              <span>Nessuna Scheda - Solo Uso Interno (Rosso)</span>
            </div>
          </div>

          {/* FLOAT DETAIL CARD FOR PIN HOVER / SELECTION */}
          <AnimatePresence>
            {(hoveredPin || selectedContract) && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-xl p-3.5 border border-slate-100 shadow-xl z-20"
              >
                {(() => {
                  const target = hoveredPin || selectedContract;
                  if (!target) return null;
                  return (
                    <div>
                      <div className="flex items-start justify-between mb-1.5">
                        <div>
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-brand-primary bg-brand-primary/10 px-2 py-0.5 rounded-full mb-1">
                            {target.regione} ({target.citta})
                          </span>
                          <h4 className="text-xs font-bold text-slate-800 leading-tight">
                            {target.nome}
                          </h4>
                        </div>
                        <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded border border-slate-100">
                          Cod. {target.codice}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {target.tipologia.map((t) => {
                          const details = getTherapyDetails(t);
                          const Icon = details.icon;

                          return (
                            <span
                              key={t}
                              className={`text-[9px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 border ${details.colorClass}`}
                            >
                              <Icon className="w-2.5 h-2.5" />
                              {t}
                            </span>
                          );
                        })}
                        <span className="ml-auto text-[10px] text-brand-accent font-semibold flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
                          {target.attivoSuViviopen ? 'VIVIOPEN ATTIVO' : 'VIVIOPEN DISATTIVATO'}
                        </span>
                      </div>

                      <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500">
                        <span className="truncate max-w-[200px]">
                          <strong>Scheda:</strong> {target.schedaPrescrittiva}
                        </span>
                        {hoveredPin && !selectedContract && (
                          <span className="text-brand-primary font-medium">Clicca per bloccare</span>
                        )}
                        {selectedContract && hoveredPin?.id !== selectedContract.id && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectContract(null);
                            }}
                            className="text-slate-400 hover:text-slate-600 underline font-medium"
                          >
                            Chiudi
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })()}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Regions Sidebar density list */}
      <div className="w-full lg:w-80 flex flex-col">
        <div className="mb-4">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-brand-primary fill-brand-primary" />
            CONTRATTI PER REGIONE
          </h4>
          <p className="text-xs text-slate-500">
            Seleziona una regione per evidenziare i contratti e le relative terapie
          </p>
        </div>

        <div className="flex-1 overflow-y-auto max-h-[440px] pr-1 space-y-1.5 scrollbar-thin">
          {activeRegions.map((region) => {
            const isSelected = selectedRegion === region.nome;
            const isHovered = hoveredRegion === region.nome;
            const percentage = Math.min(100, (region.count / 6) * 100); // 6 is max (Liguria)
            const { hasContracts, allActive } = regionStatus[region.nome] || { hasContracts: false, allActive: false };

            // Find what therapies are active in this specific region to render their corresponding Vivisol icons
            const regionContracts = contracts.filter((c) => c.regione === region.nome);
            const hasOtd = regionContracts.some((c) => c.tipologia.includes('OTD') || c.tipologia.includes('OTLT'));
            const hasVtd = regionContracts.some((c) => c.tipologia.includes('VTD'));
            const hasNed = regionContracts.some((c) => c.tipologia.includes('NED') || c.tipologia.includes('NPD') || c.tipologia.includes('NAD'));

            return (
              <div
                key={region.codice}
                onClick={() => {
                  onSelectRegion(isSelected ? '' : region.nome);
                  onSelectContract(null); // Clear selected pin
                }}
                onMouseEnter={() => setHoveredRegion(region.nome)}
                onMouseLeave={() => setHoveredRegion(null)}
                className={`p-2.5 rounded-xl border cursor-pointer transition-all flex flex-col gap-1.5 ${
                  isSelected
                    ? hasContracts
                      ? allActive
                        ? 'bg-brand-accent/5 border-brand-accent/30 shadow-sm'
                        : 'bg-amber-50 border-amber-200 shadow-sm'
                      : 'bg-red-50 border-red-200 shadow-sm'
                    : isHovered
                    ? hasContracts
                      ? 'bg-slate-50 border-slate-200'
                      : 'bg-red-50/30 border-red-200/50'
                    : hasContracts
                    ? 'bg-white border-slate-100 hover:border-slate-200'
                    : 'bg-red-50/10 border-red-100/50 hover:border-red-200/30'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-2.5 h-2.5 rounded-full transition-all ${
                        hasContracts
                          ? allActive
                            ? 'bg-brand-accent scale-110 ring-2 ring-brand-accent/20'
                            : 'bg-amber-500 scale-110 ring-2 ring-amber-100'
                          : 'bg-red-500 scale-110 ring-2 ring-red-100'
                      }`}
                    />
                    <span
                      className={`text-xs font-bold transition-colors ${
                        isSelected
                          ? hasContracts
                            ? allActive
                              ? 'text-[#4e7d14] font-extrabold'
                              : 'text-amber-700 font-extrabold'
                            : 'text-red-700 font-extrabold'
                          : hasContracts
                          ? 'text-slate-700'
                          : 'text-red-600 font-semibold'
                      }`}
                    >
                      {region.nome}
                    </span>
                    {/* Tiny status badge */}
                    {hasContracts ? (
                      <span className={`text-[8px] font-bold px-1.5 py-0.2 rounded shrink-0 ${
                        allActive
                          ? 'bg-brand-accent/10 text-brand-accent'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {allActive ? 'Solo Attivi' : 'Inattivi'}
                      </span>
                    ) : (
                      <span className="text-[8px] font-bold px-1.5 py-0.2 rounded shrink-0 bg-red-100 text-red-800">
                        solo schede ad uso interno
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`text-xs font-mono font-bold px-2 py-0.5 rounded-md ${
                        hasContracts
                          ? isSelected
                            ? allActive
                              ? 'bg-brand-accent/15 text-brand-accent'
                              : 'bg-amber-100 text-amber-800'
                            : 'bg-slate-100 text-slate-700'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {region.count} {region.count === 1 ? 'scheda' : 'schede'}
                    </span>
                  </div>
                </div>

                {/* Therapy Icons Row inside Region list for high visual finish */}
                {hasContracts && (
                  <div className="flex items-center gap-1.5 pl-4.5 flex-wrap">
                    <span className="text-[9px] text-slate-400 font-medium shrink-0">Terapie attive:</span>
                    <div className="flex flex-wrap gap-1">
                      {regionContracts
                        .flatMap((c) => c.tipologia)
                        .filter((value, index, self) => self.indexOf(value) === index)
                        .map((t) => {
                          const details = getTherapyDetails(t);
                          const Icon = details.icon;
                          return (
                            <span
                              key={t}
                              className={`p-0.5 rounded border flex items-center justify-center ${details.colorClass}`}
                              title={details.label}
                            >
                              <Icon className="w-3 h-3" />
                            </span>
                          );
                        })}
                    </div>
                  </div>
                )}

                {/* Micro density bar */}
                {region.count > 0 && (
                  <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden mt-0.5">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      className={`h-full ${
                        isSelected
                          ? allActive
                            ? 'bg-brand-accent'
                            : 'bg-amber-500'
                          : allActive
                          ? 'bg-brand-accent/70'
                          : 'bg-amber-400/80'
                      }`}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
