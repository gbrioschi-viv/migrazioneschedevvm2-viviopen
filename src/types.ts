/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ServiceType = 
  | 'OTD' 
  | 'VTD' 
  | 'NED' 
  | 'NPD' 
  | 'OTLT' 
  | 'NAD' 
  | 'SONNO' 
  | 'AEROSOL' 
  | 'TELEMEDICINA' 
  | 'ASSISTENZA' 
  | 'AUSILI' 
  | 'Altro';

export interface Contract {
  id: string;
  codice: string; // e.g. "3328", "3573"
  nome: string; // e.g. "SERVICE OTD-VTD AUSL FERRARA - Vivisol"
  ente: string; // e.g. "AUSL Ferrara", "APSS Trento"
  regione: string; // e.g. "Liguria", "Lombardia"
  citta: string; // e.g. "Ferrara", "Trento", "Genova"
  tipologia: ServiceType[];
  schedaPrescrittiva: string; // e.g. "Scheda Prescrittiva V2", "Cough Assist VTD"
  attivoSuViviopen: boolean;
  note?: string;
  lat: number; // For map placement
  lon: number; // For map placement
  dataAttivazione?: string; // Optional activation date
  area?: 'DVCN AREA CENTRO' | 'DVNO AREA NORD' | 'DVCS AREA SUD' | 'ALTRE AREE';
}

export interface RegionInfo {
  nome: string;
  codice: string; // e.g. "LIG", "LOM"
  lat: number; // Approximate center
  lon: number; // Approximate center
}

export interface FilterState {
  search: string;
  regione: string;
  tipologia: string;
  attivoViviopen: 'all' | 'active' | 'inactive';
}
