/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Save, AlertCircle, FilePlus2, CheckSquare, Square } from 'lucide-react';
import { Contract, ServiceType } from '../types';
import { REGIONS, getContractArea } from '../data/contracts';

interface AddEditContractModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (contract: Omit<Contract, 'id'> & { id?: string }) => void;
  contractToEdit: Contract | null;
}

export default function AddEditContractModal({
  isOpen,
  onClose,
  onSave,
  contractToEdit,
}: AddEditContractModalProps) {
  const [codice, setCodice] = useState('');
  const [nome, setNome] = useState('');
  const [ente, setEnte] = useState('');
  const [regione, setRegione] = useState('Lombardia');
  const [citta, setCitta] = useState('');
  const [area, setArea] = useState<'DVCN AREA CENTRO' | 'DVNO AREA NORD' | 'DVCS AREA SUD' | 'ALTRE AREE'>('DVNO AREA NORD');
  const [tipologia, setTipologia] = useState<ServiceType[]>([]);
  const [schedaPrescrittiva, setSchedaPrescrittiva] = useState('');
  const [note, setNote] = useState('');
  const [attivoSuViviopen, setAttivoSuViviopen] = useState(true);
  const [error, setError] = useState('');

  // Update form fields when editing changes
  useEffect(() => {
    if (contractToEdit) {
      setCodice(contractToEdit.codice);
      setNome(contractToEdit.nome);
      setEnte(contractToEdit.ente);
      setRegione(contractToEdit.regione);
      setCitta(contractToEdit.citta);
      setArea(contractToEdit.area || getContractArea(contractToEdit.codice, contractToEdit.nome));
      setTipologia(contractToEdit.tipologia);
      setSchedaPrescrittiva(contractToEdit.schedaPrescrittiva);
      setNote(contractToEdit.note || '');
      setAttivoSuViviopen(contractToEdit.attivoSuViviopen);
    } else {
      // Clear for addition
      setCodice('');
      setNome('');
      setEnte('');
      setRegione('Lombardia');
      setCitta('');
      setArea('DVNO AREA NORD');
      setTipologia([]);
      setSchedaPrescrittiva('');
      setNote('');
      setAttivoSuViviopen(true);
    }
    setError('');
  }, [contractToEdit, isOpen]);

  const handleTypeToggle = (type: ServiceType) => {
    if (tipologia.includes(type)) {
      setTipologia(tipologia.filter((t) => t !== type));
    } else {
      setTipologia([...tipologia, type]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!codice.trim()) return setError('Il codice contratto è richiesto.');
    if (!nome.trim()) return setError('Il nome del contratto è richiesto.');
    if (!ente.trim()) return setError('L\'ente o ASL è richiesto.');
    if (!citta.trim()) return setError('La città di riferimento è richiesta.');
    if (tipologia.length === 0) return setError('Seleziona almeno una tipologia di servizio.');
    if (!schedaPrescrittiva.trim()) return setError('La descrizione della scheda prescrittiva è richiesta.');

    // Find region center to assign lat/lon
    const regionInfo = REGIONS.find((r) => r.nome === regione);
    const defaultLat = regionInfo?.lat || 45.4642;
    const defaultLon = regionInfo?.lon || 9.1900;

    // Add slight random offset to coordinate so pins in same region/city don't overlap completely
    const randomOffsetLat = (Math.random() - 0.5) * 0.08;
    const randomOffsetLon = (Math.random() - 0.5) * 0.08;

    onSave({
      id: contractToEdit?.id,
      codice,
      nome,
      ente,
      regione,
      citta,
      area,
      tipologia,
      schedaPrescrittiva,
      note,
      attivoSuViviopen,
      lat: defaultLat + randomOffsetLat,
      lon: defaultLon + randomOffsetLon,
      dataAttivazione: contractToEdit?.dataAttivazione || new Date().toISOString().split('T')[0],
    });

    onClose();
  };

  const typesToRender: ServiceType[] = [
    'OTD',
    'VTD',
    'NED',
    'NPD',
    'OTLT',
    'NAD',
    'SONNO',
    'AEROSOL',
    'TELEMEDICINA',
    'ASSISTENZA',
    'AUSILI',
    'Altro',
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="bg-white rounded-2xl shadow-xl w-full max-w-xl overflow-hidden z-10 max-h-[90vh] flex flex-col border border-slate-100"
          >
            {/* Modal Header */}
            <div className="bg-slate-50 border-b border-slate-100 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FilePlus2 className="w-5 h-5 text-brand-primary" />
                <h3 className="text-sm font-bold text-slate-800">
                  {contractToEdit ? 'Modifica Contratto Prescrittivo' : 'Nuovo Contratto Viviopen'}
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-slate-200 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body / Form */}
            <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-4 flex-1">
              {error && (
                <div className="p-3 bg-red-50 border border-red-100 rounded-xl flex items-start gap-2.5 text-red-700 text-xs font-semibold">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Codice Contratto */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Codice Contratto / Gara *
                  </label>
                  <input
                    type="text"
                    value={codice}
                    onChange={(e) => setCodice(e.target.value)}
                    placeholder="Es. 3326"
                    className="w-full bg-slate-50 text-xs text-slate-800 px-3.5 py-2.5 rounded-lg border border-slate-200 focus:border-brand-primary focus:bg-white focus:outline-none transition-all placeholder-slate-400 font-medium"
                  />
                </div>

                {/* Ente / ASL */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Ente Appaltante / ASL *
                  </label>
                  <input
                    type="text"
                    value={ente}
                    onChange={(e) => setEnte(e.target.value)}
                    placeholder="Es. APSS Trento"
                    className="w-full bg-slate-50 text-xs text-slate-800 px-3.5 py-2.5 rounded-lg border border-slate-200 focus:border-brand-primary focus:bg-white focus:outline-none transition-all placeholder-slate-400 font-medium"
                  />
                </div>
              </div>

              {/* Nome Contratto */}
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  Descrizione Estesa Contratto *
                </label>
                <input
                  type="text"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Es. APSS Trento OTD - VTD (Arco di Trento)"
                  className="w-full bg-slate-50 text-xs text-slate-800 px-3.5 py-2.5 rounded-lg border border-slate-200 focus:border-brand-primary focus:bg-white focus:outline-none transition-all placeholder-slate-400 font-medium"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Regione */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Regione *
                  </label>
                  <select
                    value={regione}
                    onChange={(e) => setRegione(e.target.value)}
                    className="w-full bg-slate-50 text-xs text-slate-700 px-3 py-2.5 rounded-lg border border-slate-200 focus:border-brand-primary focus:bg-white focus:outline-none transition-all font-semibold cursor-pointer"
                  >
                    {REGIONS.map((r) => (
                      <option key={r.codice} value={r.nome}>
                        {r.nome}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Città */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Città Principale *
                  </label>
                  <input
                    type="text"
                    value={citta}
                    onChange={(e) => setCitta(e.target.value)}
                    placeholder="Es. Trento"
                    className="w-full bg-slate-50 text-xs text-slate-800 px-3.5 py-2.5 rounded-lg border border-slate-200 focus:border-brand-primary focus:bg-white focus:outline-none transition-all placeholder-slate-400 font-medium"
                  />
                </div>

                {/* Area di Afferenza */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Area di Afferenza *
                  </label>
                  <select
                    value={area}
                    onChange={(e) => setArea(e.target.value as any)}
                    className="w-full bg-slate-50 text-xs text-slate-700 px-3 py-2.5 rounded-lg border border-slate-200 focus:border-brand-primary focus:bg-white focus:outline-none transition-all font-semibold cursor-pointer"
                  >
                    <option value="DVNO AREA NORD">DVNO Area Nord</option>
                    <option value="DVCN AREA CENTRO">DVCN Area Centro</option>
                    <option value="DVCS AREA SUD">DVCS Area Sud</option>
                    <option value="ALTRE AREE">Consociate</option>
                  </select>
                </div>
              </div>

              {/* Tipologia Servizio */}
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  Tipologie di Servizio Integrate * (Seleziona uno o più)
                </label>
                <div className="flex flex-wrap gap-2">
                  {typesToRender.map((type) => {
                    const isSelected = tipologia.includes(type);
                    return (
                      <button
                        type="button"
                        key={type}
                        onClick={() => handleTypeToggle(type)}
                        className={`text-xs font-semibold px-3 py-2 rounded-lg border flex items-center gap-1.5 transition-all select-none ${
                          isSelected
                            ? 'bg-brand-primary/10 border-brand-primary/25 text-brand-primary shadow-sm'
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {isSelected ? (
                          <CheckSquare className="w-4 h-4 text-brand-primary" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-400" />
                        )}
                        <span>
                          {type === 'OTD' && 'Ossigeno (OTD)'}
                          {type === 'VTD' && 'Ventilazione (VTD)'}
                          {type === 'NED' && 'Enterale (NED)'}
                          {type === 'NPD' && 'Parenterale (NPD)'}
                          {type === 'OTLT' && 'Ossigeno (OTLT)'}
                          {type === 'NAD' && 'Nutrizione (NAD)'}
                          {type === 'SONNO' && 'Sonno (OSA)'}
                          {type === 'AEROSOL' && 'Aerosol'}
                          {type === 'TELEMEDICINA' && 'Telemedicina'}
                          {type === 'ASSISTENZA' && 'Assistenza Domiciliare'}
                          {type === 'AUSILI' && 'Ausili Sanitari'}
                          {type === 'Altro' && 'Altro'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Scheda Prescrittiva */}
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  Nomenclatore / Nome Scheda Prescrittiva Viviopen *
                </label>
                <input
                  type="text"
                  value={schedaPrescrittiva}
                  onChange={(e) => setSchedaPrescrittiva(e.target.value)}
                  placeholder="Es. Trento - Scheda Prescrittiva V2"
                  className="w-full bg-slate-50 text-xs text-slate-800 px-3.5 py-2.5 rounded-lg border border-slate-200 focus:border-brand-primary focus:bg-white focus:outline-none transition-all placeholder-slate-400 font-medium"
                />
              </div>

              {/* Note */}
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  Note aggiuntive
                </label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Note sul collaudo, schede attive o specificità regionali..."
                  rows={3}
                  className="w-full bg-slate-50 text-xs text-slate-800 px-3.5 py-2.5 rounded-lg border border-slate-200 focus:border-brand-primary focus:bg-white focus:outline-none transition-all placeholder-slate-400 font-medium resize-none"
                />
              </div>

              {/* Viviopen Active Toggle */}
              <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                <div>
                  <h4 className="text-xs font-bold text-slate-700">Abilita subito su Viviopen</h4>
                  <p className="text-[10px] text-slate-400">
                    Il contratto apparirà evidenziato in verde come attivo
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={attivoSuViviopen}
                  onChange={(e) => setAttivoSuViviopen(e.target.checked)}
                  className="w-4 h-4 text-brand-primary rounded border-slate-300 focus:ring-brand-primary"
                />
              </div>
            </form>

            {/* Modal Footer */}
            <div className="bg-slate-50 border-t border-slate-100 px-6 py-4 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="text-xs font-bold text-slate-500 hover:text-slate-700 px-4 py-2.5 rounded-lg hover:bg-slate-100 transition-colors"
              >
                Annulla
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                className="bg-brand-primary hover:bg-brand-primary/90 text-white text-xs font-bold px-4 py-2.5 rounded-lg shadow-sm flex items-center gap-1.5 transition-all"
              >
                <Save className="w-4 h-4" />
                Salva Contratto
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
