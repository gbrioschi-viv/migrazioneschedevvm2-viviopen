/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  MapPin, 
  HelpCircle, 
  Activity, 
  UserCheck, 
  ShieldCheck, 
  Layers, 
  LayoutDashboard,
  CheckCircle,
  FileSpreadsheet,
  Trash2,
  AlertTriangle,
  X
} from 'lucide-react';

import { Contract } from './types';
import { INITIAL_CONTRACTS, getContractArea } from './data/contracts';
import StatsGrid from './components/StatsGrid';
import InteractiveMap from './components/InteractiveMap';
import ChartsPanel from './components/ChartsPanel';
import ContractList from './components/ContractList';
import AddEditContractModal from './components/AddEditContractModal';
import TherapiesGrid from './components/TherapiesGrid';

const LOCAL_STORAGE_KEY = 'viviopen_contracts_list';
const DELETED_CONTRACTS_KEY = 'viviopen_deleted_contract_ids';

export default function App() {
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [selectedRegion, setSelectedRegion] = useState<string>('');
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);
  const [selectedArea, setSelectedArea] = useState<string>('all');
  const [selectedTherapy, setSelectedTherapy] = useState<string>('all');
  
  // Modal controllers
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [contractToEdit, setContractToEdit] = useState<Contract | null>(null);
  const [contractToDelete, setContractToDelete] = useState<Contract | null>(null);

  // Load contracts on mount
  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    const deletedRaw = localStorage.getItem(DELETED_CONTRACTS_KEY);
    const deletedIds: string[] = deletedRaw ? JSON.parse(deletedRaw) : [];

    if (saved) {
      try {
        const parsed: Contract[] = JSON.parse(saved);
        // Merge saved list with INITIAL_CONTRACTS to guarantee any new static entries are loaded and updated
        const merged = parsed.map((p) => {
          const initial = INITIAL_CONTRACTS.find((init) => init.id === p.id);
          if (initial) {
            return {
              ...initial,
              attivoSuViviopen: p.attivoSuViviopen
            };
          }
          return p;
        });
        let hasNew = false;
        
        INITIAL_CONTRACTS.forEach((initial) => {
          const exists = merged.some((m) => m.id === initial.id);
          const isDeleted = deletedIds.includes(initial.id);
          if (!exists && !isDeleted) {
            merged.push(initial);
            hasNew = true;
          }
        });

        // Exclude any contracts that are in deletedIds
        const filteredMerged = merged.filter((c) => !deletedIds.includes(c.id));

        const withArea = filteredMerged.map((c) => ({
          ...c,
          area: c.area || getContractArea(c.codice, c.nome),
        }));

        if (hasNew || filteredMerged.length !== merged.length) {
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(withArea));
        }
        setContracts(withArea);
      } catch (e) {
        const filteredInitial = INITIAL_CONTRACTS.filter((c) => !deletedIds.includes(c.id));
        const withArea = filteredInitial.map((c) => ({
          ...c,
          area: c.area || getContractArea(c.codice, c.nome),
        }));
        setContracts(withArea);
      }
    } else {
      const filteredInitial = INITIAL_CONTRACTS.filter((c) => !deletedIds.includes(c.id));
      const withArea = filteredInitial.map((c) => ({
        ...c,
        area: c.area || getContractArea(c.codice, c.nome),
      }));
      setContracts(withArea);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(withArea));
    }
  }, []);

  // Save helper
  const saveContractsToStorage = (updatedList: Contract[]) => {
    const withArea = updatedList.map((c) => ({
      ...c,
      area: c.area || getContractArea(c.codice, c.nome),
    }));
    setContracts(withArea);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(withArea));
  };

  // Toggle Viviopen activation status
  const handleToggleViviopen = (id: string) => {
    const updated = contracts.map((c) => {
      if (c.id === id) {
        return { ...c, attivoSuViviopen: !c.attivoSuViviopen };
      }
      return c;
    });
    saveContractsToStorage(updated);
    
    // Update selected pin state if currently viewed
    if (selectedContract && selectedContract.id === id) {
      setSelectedContract({ 
        ...selectedContract, 
        attivoSuViviopen: !selectedContract.attivoSuViviopen 
      });
    }
  };

  // Create or update contract
  const handleSaveContract = (contractData: Omit<Contract, 'id'> & { id?: string }) => {
    if (contractData.id) {
      // Edit mode
      const updated = contracts.map((c) => {
        if (c.id === contractData.id) {
          return { ...c, ...contractData } as Contract;
        }
        return c;
      });
      saveContractsToStorage(updated);
    } else {
      // Add mode
      const newContract: Contract = {
        ...contractData,
        id: `custom-${Date.now()}`,
      };
      saveContractsToStorage([...contracts, newContract]);
    }
    setContractToEdit(null);
  };

  // Delete contract trigger
  const handleDeleteContract = (id: string) => {
    const target = contracts.find((c) => c.id === id);
    if (target) {
      setContractToDelete(target);
    }
  };

  // Actual deletion confirmation
  const handleConfirmDelete = () => {
    if (!contractToDelete) return;
    const id = contractToDelete.id;
    const updated = contracts.filter((c) => c.id !== id);
    
    // Save to deleted list
    const deletedRaw = localStorage.getItem(DELETED_CONTRACTS_KEY);
    const deletedIds: string[] = deletedRaw ? JSON.parse(deletedRaw) : [];
    if (!deletedIds.includes(id)) {
      deletedIds.push(id);
      localStorage.setItem(DELETED_CONTRACTS_KEY, JSON.stringify(deletedIds));
    }

    saveContractsToStorage(updated);
    
    if (selectedContract && selectedContract.id === id) {
      setSelectedContract(null);
    }
    setContractToDelete(null);
  };

  // Reset all filters
  const handleResetFilters = () => {
    setSelectedRegion('');
    setSelectedContract(null);
    setSelectedTherapy('all');
  };

  // Trigger modal for add
  const handleOpenAddModal = () => {
    setContractToEdit(null);
    setIsModalOpen(true);
  };

  // Trigger modal for edit
  const handleOpenEditModal = (contract: Contract) => {
    setContractToEdit(contract);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-bg-sleek text-slate-800 font-sans flex flex-col pb-16">
      {/* TOP SECURITY BANNER */}
      <div className="bg-brand-primary text-white px-4 py-1.5 text-center text-[11px] font-bold tracking-wide flex items-center justify-center gap-1.5 select-none shadow-sm">
        <span>VVM2 ➔ VIVIOPEN</span>
      </div>

      {/* PROFESSIONAL MEDICAL ACCENT HEADER */}
      <header className="bg-white border-b border-slate-200/80 shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-sm font-black text-brand-primary tracking-wider">VVM2</span>
                <span className="w-1 h-3 bg-slate-200 rounded-full" />
                <span className="text-xs font-bold text-brand-primary bg-brand-primary/10 px-1.5 py-0.5 rounded uppercase">Viviopen</span>
              </div>
              <h1 className="text-[11px] font-bold text-slate-500 tracking-tight leading-none mt-0.5">
                Migrazioni form prescrittivi da Vivimedical 2 a Viviopen
              </h1>
            </div>
          </div>

          {/* User Profile Info & Interactive Actions */}
          <div className="flex items-center gap-4">
            {/* Operator Session Info (Replaced with Internal Use Notice) */}
            <div className="hidden md:flex items-center gap-1.5 bg-amber-500/10 text-amber-700 border border-amber-500/20 px-3 py-1.5 rounded-xl text-xs font-extrabold select-none">
              <span>⚠️ Applicazione ad uso interno</span>
            </div>

            {/* Quick Add Button */}
            <button
              onClick={handleOpenAddModal}
              className="bg-brand-primary hover:bg-brand-primary/90 text-white text-xs font-bold px-3.5 py-2.5 rounded-xl shadow-md shadow-brand-primary/10 flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Plus className="w-4 h-4 text-white stroke-[3]" />
              <span>Nuovo Contratto</span>
            </button>
          </div>
        </div>
      </header>

      {/* DASHBOARD CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 flex-1 space-y-6">
        
        {/* Welcome Section / Subtitle */}
        <div className="bg-gradient-to-r from-brand-primary to-[#4e7d14] rounded-2xl p-6 text-white shadow-xl shadow-brand-primary/10 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
          {/* Background visuals */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-primary/25 via-transparent to-transparent pointer-events-none" />
          <div className="absolute -bottom-4 -left-4 w-48 h-48 rounded-full bg-brand-primary/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-1 max-w-2xl">
            <h2 className="text-lg font-black tracking-tight sm:text-xl flex items-center gap-2">
              <LayoutDashboard className="w-5.5 h-5.5 text-lime-100" />
              Mappa Interattiva Stato Attivazione Schede
            </h2>
            <p className="text-xs text-emerald-50 leading-relaxed font-medium">
              In questa sezione è possibile verificare quali schede prescrittive dei contratti sanitari Vivisol (Ossigenoterapia OTD/OTLT, Ventiloterapia VTD, Nutrizione NED/NPD/NAD, ecc.) sono già state caricate ed abilitate su <strong className="text-white underline">VIVIOPEN</strong>, o se sono ancora schede da attivare nel portale prescrittivo interno.
            </p>
          </div>

          <div className="relative z-10 shrink-0 flex flex-col sm:flex-row gap-3">
            <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-3 text-center sm:text-left min-w-[120px]">
              <div className="text-[10px] font-bold text-lime-100 uppercase tracking-wider">
                Schede Totali
              </div>
              <div className="text-xl font-extrabold">{contracts.length}</div>
            </div>
            <div className="bg-white/15 backdrop-blur-sm border border-white/20 rounded-xl p-3 text-center sm:text-left min-w-[120px]">
              <div className="text-[10px] font-bold text-brand-accent/80 uppercase tracking-wider">
                Attive su Viviopen
              </div>
              <div className="text-xl font-extrabold text-brand-accent">
                {contracts.filter((c) => c.attivoSuViviopen).length}
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-3 text-center sm:text-left min-w-[120px]">
              <div className="text-[10px] font-bold text-amber-200 uppercase tracking-wider">
                Schede da Attivare
              </div>
              <div className="text-xl font-extrabold text-amber-300">
                {contracts.filter((c) => !c.attivoSuViviopen).length}
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Area Selector Tabs */}
        <div className="bg-white p-2.5 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="flex items-center gap-2.5 px-3">
            <div className="w-8 h-8 rounded-lg bg-brand-primary/10 flex items-center justify-center text-brand-primary">
              <Layers className="w-4.5 h-4.5" />
            </div>
            <div>
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block">Divisione per Aree Territoriali</span>
              <span className="text-[10px] text-slate-400 font-medium">Filtra l'intero monitoraggio per area di afferenza</span>
            </div>
          </div>
          <div className="flex bg-slate-100 p-1 rounded-xl w-full sm:w-auto self-stretch sm:self-auto gap-1 flex-wrap sm:flex-nowrap">
            <button
              onClick={() => setSelectedArea('all')}
              className={`flex-1 sm:flex-none text-center px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 ${
                selectedArea === 'all'
                  ? 'bg-white text-brand-primary shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Tutte le Aree ({contracts.length})
            </button>
            <button
              onClick={() => setSelectedArea('DVNO AREA NORD')}
              className={`flex-1 sm:flex-none text-center px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 ${
                selectedArea === 'DVNO AREA NORD'
                  ? 'bg-white text-rose-600 shadow-sm'
                  : 'text-slate-500 hover:text-rose-600'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
              DVNO Nord ({contracts.filter(c => c.area === 'DVNO AREA NORD').length})
            </button>
            <button
              onClick={() => setSelectedArea('DVCN AREA CENTRO')}
              className={`flex-1 sm:flex-none text-center px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 ${
                selectedArea === 'DVCN AREA CENTRO'
                  ? 'bg-white text-amber-600 shadow-sm'
                  : 'text-slate-500 hover:text-amber-600'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
              DVCN Centro ({contracts.filter(c => c.area === 'DVCN AREA CENTRO').length})
            </button>
            <button
              onClick={() => setSelectedArea('DVCS AREA SUD')}
              className={`flex-1 sm:flex-none text-center px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 ${
                selectedArea === 'DVCS AREA SUD'
                  ? 'bg-white text-emerald-600 shadow-sm'
                  : 'text-slate-500 hover:text-emerald-600'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
              DVCS Sud ({contracts.filter(c => c.area === 'DVCS AREA SUD').length})
            </button>
            <button
              onClick={() => setSelectedArea('ALTRE AREE')}
              className={`flex-1 sm:flex-none text-center px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 ${
                selectedArea === 'ALTRE AREE'
                  ? 'bg-white text-slate-700 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-slate-500 shrink-0" />
              Consociate ({contracts.filter(c => c.area === 'ALTRE AREE').length})
            </button>
          </div>
        </div>

        {/* Derived list for synchronized components */}
        {(() => {
          const displayedContracts = selectedArea === 'all' 
            ? contracts 
            : contracts.filter((c) => c.area === selectedArea);

          // Apply therapy card filter
          let filteredByTherapy = displayedContracts;
          if (selectedTherapy !== 'all') {
            if (selectedTherapy === 'OTD') {
              filteredByTherapy = displayedContracts.filter((c) => c.tipologia.includes('OTD') || c.tipologia.includes('OTLT'));
            } else if (selectedTherapy === 'VTD') {
              filteredByTherapy = displayedContracts.filter((c) => c.tipologia.includes('VTD'));
            } else if (selectedTherapy === 'SONNO') {
              filteredByTherapy = displayedContracts.filter((c) => 
                c.tipologia.includes('SONNO') || 
                c.nome.toLowerCase().includes('sonno') || 
                (c.note || '').toLowerCase().includes('polisonno') || 
                (c.note || '').toLowerCase().includes('apne')
              );
            } else if (selectedTherapy === 'AEROSOL') {
              filteredByTherapy = displayedContracts.filter((c) => 
                c.tipologia.includes('AEROSOL') || 
                c.nome.toLowerCase().includes('aerosol') || 
                (c.note || '').toLowerCase().includes('aerosol')
              );
            } else if (selectedTherapy === 'TELEMEDICINA') {
              filteredByTherapy = displayedContracts.filter((c) => 
                c.tipologia.includes('TELEMEDICINA') || 
                c.nome.toLowerCase().includes('telemed') || 
                (c.note || '').toLowerCase().includes('telemonit')
              );
            } else if (selectedTherapy === 'ASSISTENZA') {
              filteredByTherapy = displayedContracts.filter((c) => 
                c.tipologia.includes('ASSISTENZA') || 
                c.nome.toLowerCase().includes('assistenza') || 
                (c.note || '').toLowerCase().includes('domiciliare')
              );
            } else if (selectedTherapy === 'AUSILI') {
              filteredByTherapy = displayedContracts.filter((c) => 
                c.tipologia.includes('AUSILI') || 
                c.nome.toLowerCase().includes('ausili') || 
                (c.note || '').toLowerCase().includes('ausilio')
              );
            } else if (selectedTherapy === 'NED') {
              filteredByTherapy = displayedContracts.filter((c) => 
                c.tipologia.includes('NED') || 
                c.tipologia.includes('NPD') || 
                c.tipologia.includes('NAD')
              );
            }
          }

          return (
            <>
              {/* 1. Interactive Therapy Reference Grid */}
              <TherapiesGrid 
                contracts={displayedContracts} 
                selectedTherapy={selectedTherapy} 
                onSelectTherapy={setSelectedTherapy} 
              />

              {/* 2. Statistics Cards Grid */}
              <StatsGrid contracts={filteredByTherapy} />

              {/* 3. Interactive Map Section */}
              <InteractiveMap
                contracts={filteredByTherapy}
                selectedRegion={selectedRegion}
                onSelectRegion={setSelectedRegion}
                selectedContract={selectedContract}
                onSelectContract={setSelectedContract}
              />

              {/* 4. Recharts Graphics Dashboard */}
              <ChartsPanel contracts={filteredByTherapy} />

              {/* 5. Complete Searchable Table & Detailed Action Base */}
              <ContractList
                contracts={filteredByTherapy}
                onToggleViviopen={handleToggleViviopen}
                onEditContract={handleOpenEditModal}
                onDeleteContract={handleDeleteContract}
                selectedRegion={selectedRegion}
                onSelectRegion={setSelectedRegion}
              />
            </>
          );
        })()}
      </main>

      {/* FOOTER */}
      <footer className="mt-12 text-center text-slate-400 max-w-7xl mx-auto px-4">
        <div className="border-t border-slate-200 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-semibold text-slate-400">
          <p>© {new Date().getFullYear()} Vivisol S.r.l. - Viviopen Platform Integration</p>
          <div className="flex gap-4">
            <span className="hover:text-slate-600 cursor-help">Contatta Amministratore</span>
            <span>•</span>
            <span className="hover:text-slate-600 cursor-help">Documentazione Tecnica</span>
          </div>
        </div>
      </footer>

      {/* ADD/EDIT OVERLAY MODAL */}
      <AddEditContractModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveContract}
        contractToEdit={contractToEdit}
      />

      {/* CONFIRM DELETE MODAL */}
      <AnimatePresence>
        {contractToDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setContractToDelete(null)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white rounded-2xl shadow-xl border border-slate-100 max-w-md w-full p-6 relative z-10 overflow-hidden text-left"
            >
              <button
                onClick={() => setContractToDelete(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-full hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-red-50 border border-red-100 flex items-center justify-center text-red-600 shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-slate-800">
                    Conferma Eliminazione
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Sei sicuro di voler rimuovere il contratto <strong className="text-slate-800 font-bold">{contractToDelete.codice} - {contractToDelete.nome}</strong> dal monitoraggio? 
                  </p>
                  <p className="text-[11px] text-red-500 font-medium">
                    Questa operazione è irreversibile e nasconderà il contratto da tutte le viste e dalle mappe.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setContractToDelete(null)}
                  className="px-4 py-2 rounded-lg text-xs font-bold text-slate-500 hover:text-slate-700 hover:bg-slate-50 border border-slate-200 transition-all"
                >
                  No, Annulla
                </button>
                <button
                  type="button"
                  onClick={handleConfirmDelete}
                  className="px-4 py-2 rounded-lg text-xs font-bold bg-red-600 text-white hover:bg-red-700 shadow-sm shadow-red-100 hover:shadow-none transition-all flex items-center gap-1.5"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Sì, Elimina
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
