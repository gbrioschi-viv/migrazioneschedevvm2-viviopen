/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Contract, RegionInfo } from '../types';

export const REGIONS: RegionInfo[] = [
  { nome: 'Abruzzo', codice: 'ABR', lat: 42.3512, lon: 13.3984 },
  { nome: 'Basilicata', codice: 'BAS', lat: 40.6436, lon: 15.8056 },
  { nome: 'Calabria', codice: 'CAL', lat: 38.9098, lon: 16.5979 },
  { nome: 'Campania', codice: 'CAM', lat: 40.8518, lon: 14.2681 },
  { nome: 'Emilia-Romagna', codice: 'EMR', lat: 44.4949, lon: 11.3426 },
  { nome: 'Friuli-Venezia Giulia', codice: 'FVG', lat: 46.0625, lon: 13.2446 },
  { nome: 'Lazio', codice: 'LAZ', lat: 41.8919, lon: 12.5113 },
  { nome: 'Liguria', codice: 'LIG', lat: 44.4183, lon: 8.9483 },
  { nome: 'Lombardia', codice: 'LOM', lat: 45.4642, lon: 9.1900 },
  { nome: 'Marche', codice: 'MAR', lat: 43.6158, lon: 13.5188 },
  { nome: 'Molise', codice: 'MOL', lat: 41.5610, lon: 14.6684 },
  { nome: 'Piemonte', codice: 'PIE', lat: 45.0703, lon: 7.6869 },
  { nome: 'Puglia', codice: 'PUG', lat: 41.1171, lon: 16.8719 },
  { nome: 'Sardegna', codice: 'SAR', lat: 40.1209, lon: 9.0129 },
  { nome: 'Sicilia', codice: 'SIC', lat: 37.5990, lon: 14.0154 },
  { nome: 'Toscana', codice: 'TOS', lat: 43.7711, lon: 11.2486 },
  { nome: 'Trentino-Alto Adige', codice: 'TAA', lat: 46.0679, lon: 11.1211 },
  { nome: 'Umbria', codice: 'UMB', lat: 43.1107, lon: 12.3908 },
  { nome: "Valle d'Aosta", codice: 'VDA', lat: 45.7389, lon: 7.3130 },
  { nome: 'Veneto', codice: 'VEN', lat: 45.4384, lon: 12.3186 },
];

export const INITIAL_CONTRACTS: Contract[] = [
  {
    id: 'c1',
    codice: '3326',
    nome: 'APSS Trento OTD - VTD (Arco di Trento)',
    ente: 'APSS Trento',
    regione: 'Trentino-Alto Adige',
    citta: 'Trento',
    tipologia: ['OTD', 'VTD'],
    schedaPrescrittiva: 'Trento - Scheda Prescrittiva V2',
    attivoSuViviopen: true,
    note: 'Field Gorizia - Contratto Arco di Trento (APSS GARA 2021). Attivata Novembre 2023.',
    lat: 46.0747,
    lon: 11.1217,
    dataAttivazione: '2023-11-01'
  },
  {
    id: 'c2_a',
    codice: '3573',
    nome: 'AST Ascoli Piceno OTD (Concentratori)',
    ente: 'AST 5 Ascoli Piceno',
    regione: 'Marche',
    citta: 'Ascoli Piceno',
    tipologia: ['OTD'],
    schedaPrescrittiva: '3573-CONCENTRATORI SERVIZIO OTD AST 5 ASCOLI',
    attivoSuViviopen: true,
    note: 'Servizio OTD Ascoli AST 5 Piceno - Attive in produzione da fine giugno 2025. In arrivo possibile integrazione con SIRTE.',
    lat: 42.8535,
    lon: 13.5758,
    dataAttivazione: '2025-06-30'
  },
  {
    id: 'c2_b',
    codice: '3573',
    nome: 'AST Ascoli Piceno OTD (Servizio)',
    ente: 'AST 5 Ascoli Piceno',
    regione: 'Marche',
    citta: 'Ascoli Piceno',
    tipologia: ['OTD'],
    schedaPrescrittiva: '3573- SERVIZIO OTD AST 5 ASCOLI PICENO',
    attivoSuViviopen: true,
    note: 'Servizio OTD Ascoli AST 5 Piceno - Attive in produzione da fine giugno 2025. In arrivo possibile integrazione con SIRTE.',
    lat: 42.8535,
    lon: 13.5758,
    dataAttivazione: '2025-06-30'
  },
  {
    id: 'c3',
    codice: '3605',
    nome: 'ASUGI-GORIZIA OTD-VTD',
    ente: 'Azienda Sanitaria Universitaria Giuliano Isontina (ASUGI)',
    regione: 'Friuli-Venezia Giulia',
    citta: 'Gorizia',
    tipologia: ['OTD', 'VTD'],
    schedaPrescrittiva: '3605 - ASUGI - OTD-VTD',
    attivoSuViviopen: true,
    note: 'Field Gorizia - Gestione integrata ossigeno e ventilazione.',
    lat: 45.9402,
    lon: 13.6217,
    dataAttivazione: '2025-05-10'
  },
  {
    id: 'c4',
    codice: '2701',
    nome: 'AULSS 1 Dolomiti OTD',
    ente: 'AULSS 1 Dolomiti (Belluno)',
    regione: 'Veneto',
    citta: 'Belluno',
    tipologia: ['OTD', 'OTLT'],
    schedaPrescrittiva: '[2701] Contratto Azienda ULS 1 Dolomiti-[20006] Programma terapeutico OTLT',
    attivoSuViviopen: true,
    note: 'Field Gorizia - Azienda ULS 1 Dolomiti (Nolo Concentratori 2701). Attivata Marzo 2025.',
    lat: 46.1425,
    lon: 12.2167,
    dataAttivazione: '2025-03-01'
  },
  {
    id: 'c5',
    codice: '2809',
    nome: 'BOLZANO - ACC.QUADRO NOLO VTD',
    ente: 'Azienda Sanitaria dell\'Alto Adige',
    regione: 'Trentino-Alto Adige',
    citta: 'Bolzano',
    tipologia: ['VTD'],
    schedaPrescrittiva: '[2809] ACCORDO QUADRO NOLO VTD BZ - [20008] Cough Assist VTD',
    attivoSuViviopen: true,
    note: 'Field Gorizia - Accordo Quadro Nolo VTD Bolzano (2809). Attivata Marzo 2026.',
    lat: 46.4908,
    lon: 11.3548,
    dataAttivazione: '2026-03-01'
  },
  {
    id: 'c6',
    codice: '3111',
    nome: 'AUSL FERRARA - Vivisol SERVICE OTD-VTD',
    ente: 'AUSL Ferrara',
    regione: 'Emilia-Romagna',
    citta: 'Ferrara',
    tipologia: ['OTD', 'VTD'],
    schedaPrescrittiva: '3111- SERVICE OTD-VTD AUSL FERRARA - Vivisol',
    attivoSuViviopen: true,
    note: 'Service OTD-VTD AUSL Ferrara (Vivisol 3111). Attivazione 10/06/2026.',
    lat: 44.8381,
    lon: 11.6198,
    dataAttivazione: '2026-06-10'
  },
  {
    id: 'c7',
    codice: '3115',
    nome: 'AUSL FERRARA - Medicair SERVICE OTD-VTD',
    ente: 'AUSL Ferrara (Medicair)',
    regione: 'Emilia-Romagna',
    citta: 'Ferrara',
    tipologia: ['OTD', 'VTD'],
    schedaPrescrittiva: '3115- SERVICE OTD-VTD AUSL FERRARA - Medicair',
    attivoSuViviopen: true,
    note: 'Service OTD-VTD AUSL Ferrara (Medicair 3115). Attivazione 10/06/2026.',
    lat: 44.8350,
    lon: 11.6100,
    dataAttivazione: '2026-06-10'
  },
  {
    id: 'c8',
    codice: '3328',
    nome: 'ASL 4 LIGURIA VTD',
    ente: 'ASL 4 Chiavarese',
    regione: 'Liguria',
    citta: 'Chiavari',
    tipologia: ['VTD'],
    schedaPrescrittiva: '[3328] ASL 4 VTD- [20041]',
    attivoSuViviopen: true,
    note: 'ASL 4 Chiavarese VTD Lotto 3. Attivata Giugno 2026.',
    lat: 44.3168,
    lon: 9.3204,
    dataAttivazione: '2026-06-01'
  },
  {
    id: 'c9',
    codice: '3096',
    nome: 'SERVIZIO NED REGIONE LIGURIA - ASL 1',
    ente: 'ASL 1 Imperiese',
    regione: 'Liguria',
    citta: 'Imperia',
    tipologia: ['NED'],
    schedaPrescrittiva: '[3096] SERVIZIO NED REGIONE LIGURIA - ASL 1- [20012]',
    attivoSuViviopen: true,
    note: 'Servizio NED Regione Liguria ASL 1. Attivata Maggio 2026.',
    lat: 43.8860,
    lon: 8.0410,
    dataAttivazione: '2026-05-01'
  },
  {
    id: 'c10',
    codice: '3539',
    nome: 'SERVIZIO NED REGIONE LIGURIA - ASL 5',
    ente: 'ASL 5 Spezzino',
    regione: 'Liguria',
    citta: 'La Spezia',
    tipologia: ['NED'],
    schedaPrescrittiva: '[3539] SERVIZIO NED REGIONE LIGURIA - ASL 5 - [20016]',
    attivoSuViviopen: true,
    note: 'Servizio NED Regione Liguria ASL 5. Attivata Aprile 2026.',
    lat: 44.1105,
    lon: 9.8363,
    dataAttivazione: '2026-04-01'
  },
  {
    id: 'c11',
    codice: '3097',
    nome: 'SERVIZIO NED REGIONE LIGURIA - ASL 2',
    ente: 'ASL 2 Savonese',
    regione: 'Liguria',
    citta: 'Savona',
    tipologia: ['NED'],
    schedaPrescrittiva: '[3097] SERVIZIO NED REGIONE LIGURIA - ASL 2 - [20013]',
    attivoSuViviopen: true,
    note: 'Servizio NED Regione Liguria ASL 2. Attivata Aprile 2026.',
    lat: 44.3079,
    lon: 8.4811,
    dataAttivazione: '2026-04-01'
  },
  {
    id: 'c12',
    codice: '3098',
    nome: 'SERVIZIO NED REGIONE LIGURIA - ASL 3',
    ente: 'ASL 3 Genovese',
    regione: 'Liguria',
    citta: 'Genova',
    tipologia: ['NED'],
    schedaPrescrittiva: '[3098] SERVIZIO NED REGIONE LIGURIA ASL 3- [20014]',
    attivoSuViviopen: true,
    note: 'Servizio NED Regione Liguria ASL 3. Attivata 26/02/2026.',
    lat: 44.4071,
    lon: 8.9340,
    dataAttivazione: '2026-02-26'
  },
  {
    id: 'c13',
    codice: '3099',
    nome: 'SERVIZIO NED REGIONE LIGURIA - ASL 4',
    ente: 'ASL 4 Chiavarese',
    regione: 'Liguria',
    citta: 'Chiavari',
    tipologia: ['NED'],
    schedaPrescrittiva: '[3099] SERVIZIO NED REGIONE LIGURIA ASL 4- [20015]',
    attivoSuViviopen: true,
    note: 'Servizio NED Regione Liguria ASL 4. Attivata Marzo 2026.',
    lat: 44.3180,
    lon: 9.3240,
    dataAttivazione: '2026-03-01'
  },
  {
    id: 'c14',
    codice: '3578',
    nome: 'ASL NA 1 - NUTRIZIONE ARTIFICIALE',
    ente: 'ASL Napoli 1 Centro',
    regione: 'Campania',
    citta: 'Napoli',
    tipologia: ['NED', 'NAD'],
    schedaPrescrittiva: 'ASL NA 1 . NUTRIZIONE ARTIFICIALE [3578] -[20033]',
    attivoSuViviopen: true,
    note: 'Programma di nutrizione artificiale e parenterale/enterale domiciliare.',
    lat: 40.8518,
    lon: 14.2681,
    dataAttivazione: '2025-04-02'
  },
  {
    id: 'c15',
    codice: '3324',
    nome: 'ASST CREMA NUTRIZIONE ENTERALE DOMICILIARE',
    ente: 'ASST Crema',
    regione: 'Lombardia',
    citta: 'Crema',
    tipologia: ['NED'],
    schedaPrescrittiva: '3324-ASST CREMA NUTRIZIONE ENTERALE DOMICILIARE',
    attivoSuViviopen: true,
    note: 'ASST Crema NED. Attivata 09/03/2026.',
    lat: 45.3639,
    lon: 9.6874,
    dataAttivazione: '2026-03-09'
  },
  {
    id: 'c16',
    codice: '3082',
    nome: 'ASST LODI NUTRIZIONE ENTERALE DOMICILIARE',
    ente: 'ASST Lodi',
    regione: 'Lombardia',
    citta: 'Lodi',
    tipologia: ['NED'],
    schedaPrescrittiva: '3082 - ASST LODI NUTRIZIONE ENTERALE DOMICILIARE',
    attivoSuViviopen: true,
    note: 'ASST Lodi NED Lotto 4 ARCA. Attivata 22/12/2025.',
    lat: 45.3139,
    lon: 9.5032,
    dataAttivazione: '2025-12-22'
  },
  {
    id: 'c17',
    codice: '3344',
    nome: 'ASST LARIANA NUTRIZIONE ENTERALE DOMICILIARE',
    ente: 'ASST Lariana',
    regione: 'Lombardia',
    citta: 'Como',
    tipologia: ['NED'],
    schedaPrescrittiva: '3344 - ASST LARIANA NUTRIZIONE ENTERALE DOMICILIARE',
    attivoSuViviopen: true,
    note: 'ARIA ASST Lariana NED. Attivata 15/07/2025.',
    lat: 45.8081,
    lon: 9.0852,
    dataAttivazione: '2025-07-15'
  },
  {
    id: 'c18',
    codice: '3370',
    nome: 'ASST MELEGNANO-MARTESANA NUTRIZIONE ENTERALE DOMICILIARE',
    ente: 'ASST Melegnano-Martesana',
    regione: 'Lombardia',
    citta: 'Melegnano',
    tipologia: ['NED'],
    schedaPrescrittiva: '3370- ASST MELEGNANO-MARTESANA NUTRIZIONE ENTERALE DOMICILIARE',
    attivoSuViviopen: true,
    note: 'ARIA ASST Melegnano-Martesana NED. Attivata 18/07/2025.',
    lat: 45.3586,
    lon: 9.3246,
    dataAttivazione: '2025-07-18'
  },
  {
    id: 'c19',
    codice: '2689',
    nome: 'GARA NUTRIZIONE OSPEDALI RIUNITI ANCONA',
    ente: 'Azienda Ospedali Riuniti Ancona',
    regione: 'Marche',
    citta: 'Ancona',
    tipologia: ['NED'],
    schedaPrescrittiva: '2689 - GARA NUTRIZIONE OSPEDALI RIUNITI ANCONA',
    attivoSuViviopen: true,
    note: 'Gara Nutrizione Ospedali Riuniti Ancona (2689). Attivata 18/11/2025.',
    lat: 43.6158,
    lon: 13.5188,
    dataAttivazione: '2025-11-18'
  },
  {
    id: 'c20',
    codice: '3636',
    nome: 'AUSL PIACENZA SERVIZIO NPD',
    ente: 'AUSL Piacenza',
    regione: 'Emilia-Romagna',
    citta: 'Piacenza',
    tipologia: ['NPD'],
    schedaPrescrittiva: '[3636] Servizio NPD AUSL Piacenza [20042]',
    attivoSuViviopen: true,
    note: 'Servizio specialistico Nutrizione Parenterale Domiciliare Piacenza.',
    lat: 45.0526,
    lon: 9.6930,
    dataAttivazione: '2025-06-01'
  },
  {
    id: 'c21',
    codice: '2937',
    nome: 'NED DOMICILIARI SAN DONA ULS 4 VENETO ORIENTALE',
    ente: 'ULS 4 Veneto Orientale',
    regione: 'Veneto',
    citta: 'San Donà di Piave',
    tipologia: ['NED'],
    schedaPrescrittiva: '[2937]NED DOMICILIARI SAN DONA ULS 4 VENETO ORIENTALE-[20010]Diete standard',
    attivoSuViviopen: true,
    note: 'NED Domiciliari San Donà ULS 4 (2937). Attivata Giugno 2025.',
    lat: 45.6311,
    lon: 12.5644,
    dataAttivazione: '2025-06-01'
  },
  {
    id: 'c22',
    codice: '3588',
    nome: 'GARA OTD UMBRIA - NIPPON GASES',
    ente: 'Regione Umbria (Nippon Gases)',
    regione: 'Umbria',
    citta: 'Perugia',
    tipologia: ['OTD'],
    schedaPrescrittiva: '[3588] GARA OTD UMBRIA - NIPPON GASES - [20034]',
    attivoSuViviopen: true,
    note: 'Gara OTD Umbria Nippon Gases - Attive dall\'1 settembre 2025 (Interfaccia Gopen).',
    lat: 43.1107,
    lon: 12.3908,
    dataAttivazione: '2025-09-01'
  },
  {
    id: 'c23',
    codice: '3381',
    nome: 'GARA OTD USL UMBRIA 1',
    ente: 'Azienda USL Umbria 1',
    regione: 'Umbria',
    citta: 'Perugia',
    tipologia: ['OTD'],
    schedaPrescrittiva: '[3381]- GARA OTD USL UMBRIA 1 - [20017] AZIENDA USL UMBRIA 1',
    attivoSuViviopen: true,
    note: 'Gara OTD USL Umbria 1 Vivisol - Attive dall\'1 settembre 2025 (Interfaccia Gopen).',
    lat: 43.1150,
    lon: 12.3800,
    dataAttivazione: '2025-09-01'
  },
  {
    id: 'c24',
    codice: '3589',
    nome: 'GARA OTD UMBRIA - MEDICAIR',
    ente: 'Regione Umbria (Medicair)',
    regione: 'Umbria',
    citta: 'Perugia',
    tipologia: ['OTD'],
    schedaPrescrittiva: '[3589] GARA OTD UMBRIA - MEDICAIR - [20035]',
    attivoSuViviopen: true,
    note: 'Gara OTD Umbria Medicair - Attive dall\'1 settembre 2025 (Interfaccia Gopen).',
    lat: 43.1050,
    lon: 12.4000,
    dataAttivazione: '2025-09-01'
  },
  {
    id: 'c25',
    codice: '1035',
    nome: 'gara NAD Inrca Ancona [251] - Prescrizione nutrizione [1035]',
    ente: 'INRCA Ancona',
    regione: 'Marche',
    citta: 'Ancona',
    tipologia: ['NAD'],
    schedaPrescrittiva: 'Prescrizione nutrizione [1035]',
    attivoSuViviopen: false,
    note: 'Field Jesi - Gara NAD Inrca Ancona. Ha alcune funzionalità di medical device, in standby.',
    lat: 43.6000,
    lon: 13.5100,
    dataAttivazione: 'In Standby'
  },
  {
    id: 'c26',
    codice: '4980',
    nome: 'OTD Linde Lucca-Versilia-Livorno-Alta Val di Cecina',
    ente: 'Linde',
    regione: 'Toscana',
    citta: 'Lucca',
    tipologia: ['OTD'],
    schedaPrescrittiva: 'OTD Linde Lucca-Versilia-Livorno-Alta Val di Cecina',
    attivoSuViviopen: false,
    note: 'Disegno schede e analisi integrazioni con anagrafe Orfea e competitor (ESTAR Toscana).',
    lat: 43.8429,
    lon: 10.5027,
    dataAttivazione: '2026-09-01'
  },
  {
    id: 'c27',
    codice: '4981',
    nome: 'OTD Medicair Massa Carrara',
    ente: 'Medicair',
    regione: 'Toscana',
    citta: 'Massa Carrara',
    tipologia: ['OTD'],
    schedaPrescrittiva: 'OTD Medicair Massa Carrara',
    attivoSuViviopen: false,
    note: 'Disegno schede e analisi integrazioni con anagrafe Orfea e competitor (ESTAR Toscana).',
    lat: 44.0326,
    lon: 10.1381,
    dataAttivazione: '2026-09-01'
  },
  {
    id: 'c28',
    codice: '4982',
    nome: 'VTD Linde Lucca-Versilia',
    ente: 'Linde',
    regione: 'Toscana',
    citta: 'Lucca',
    tipologia: ['VTD'],
    schedaPrescrittiva: 'VTD Linde Lucca-Versilia',
    attivoSuViviopen: false,
    note: 'Disegno schede e analisi integrazioni con anagrafe Orfea e competitor (ESTAR Toscana).',
    lat: 43.8500,
    lon: 10.4900,
    dataAttivazione: '2026-09-01'
  },
  {
    id: 'c29',
    codice: '4983',
    nome: 'VTD Medicair Massa Carrara',
    ente: 'Medicair',
    regione: 'Toscana',
    citta: 'Massa Carrara',
    tipologia: ['VTD'],
    schedaPrescrittiva: 'VTD Medicair Massa Carrara',
    attivoSuViviopen: false,
    note: 'Disegno schede e analisi integrazioni con anagrafe Orfea e competitor (ESTAR Toscana).',
    lat: 44.0200,
    lon: 10.1500,
    dataAttivazione: '2026-09-01'
  },
  {
    id: 'c30',
    codice: '4984',
    nome: 'NED Medicair Pisa',
    ente: 'Medicair',
    regione: 'Toscana',
    citta: 'Pisa',
    tipologia: ['NED'],
    schedaPrescrittiva: 'NED Medicair Pisa',
    attivoSuViviopen: false,
    note: 'Disegno schede e analisi integrazioni con anagrafe Orfea e competitor (ESTAR Toscana).',
    lat: 43.7085,
    lon: 10.4036,
    dataAttivazione: '2026-09-01'
  },
  {
    id: 'c31',
    codice: '4990',
    nome: 'OTD Vivisol Pisa-Valdera',
    ente: 'Vivisol',
    regione: 'Toscana',
    citta: 'Pisa',
    tipologia: ['OTD'],
    schedaPrescrittiva: 'OTD Vivisol Pisa-Valdera',
    attivoSuViviopen: false,
    note: 'Disegno schede e analisi integrazioni con anagrafe Orfea e competitor (ESTAR Toscana).',
    lat: 43.7150,
    lon: 10.3950,
    dataAttivazione: '2026-09-01'
  },
  {
    id: 'c32',
    codice: '7107',
    nome: 'ASL BA INNOVAPUGLIA LOX (3269)',
    ente: 'ASL Bari',
    regione: 'Puglia',
    citta: 'Bari',
    tipologia: ['OTD'],
    schedaPrescrittiva: '7107 – ASL BA INNOVAPUGLIA LOX (3269)',
    attivoSuViviopen: false,
    note: 'Ossigeno liquido (LOX) Gara Innovapuglia.',
    lat: 41.1171,
    lon: 16.8719,
    dataAttivazione: '2025-07-21'
  },
  {
    id: 'c33',
    codice: '7108',
    nome: 'ASL LE INNOVAPUGLIA LOX (3270)',
    ente: 'ASL Lecce',
    regione: 'Puglia',
    citta: 'Lecce',
    tipologia: ['OTD'],
    schedaPrescrittiva: '7108 – ASL LE INNOVAPUGLIA LOX (3270)',
    attivoSuViviopen: false,
    note: 'Ossigeno liquido (LOX) Gara Innovapuglia Lecce.',
    lat: 40.3515,
    lon: 18.1758,
    dataAttivazione: '2025-07-21'
  },
  {
    id: 'c34',
    codice: '5903',
    nome: 'Gara OTD Lotto 3 Nuoro e Lanusei (3182)',
    ente: 'ATS Sardegna',
    regione: 'Sardegna',
    citta: 'Nuoro',
    tipologia: ['OTD'],
    schedaPrescrittiva: '5903 - Gara OTD Lotto 3 Nuoro e Lanusei (3182)',
    attivoSuViviopen: false,
    note: 'Gara OTD Nuoro e Lanusei.',
    lat: 40.3204,
    lon: 9.3275,
    dataAttivazione: '2025-07-21'
  },
  {
    id: 'c35',
    codice: '5904',
    nome: 'Gara OTD Lotto 4 Sanluri e Carbonia (3183)',
    ente: 'ATS Sardegna',
    regione: 'Sardegna',
    citta: 'Sanluri',
    tipologia: ['OTD'],
    schedaPrescrittiva: '5904 – Gara OTD Lotto 4 Sanluri e Carbonia (3183)',
    attivoSuViviopen: false,
    note: 'Gara OTD Sanluri e Carbonia.',
    lat: 39.5616,
    lon: 8.8997,
    dataAttivazione: '2025-07-21'
  },
  {
    id: 'c36',
    codice: '963',
    nome: 'Visione e Servizi di Diagnosi Domiciliare (963)',
    ente: 'Vivisol Servizi',
    regione: 'Lazio',
    citta: 'Roma',
    tipologia: ['Altro'],
    schedaPrescrittiva: '963 – Visione e Servizi di Diagnosi Domiciliare (963)',
    attivoSuViviopen: false,
    note: 'Diagnosi domiciliare e monitoraggi polisonnografici.',
    lat: 41.8919,
    lon: 12.5113,
    dataAttivazione: '2025-07-21'
  },
  {
    id: 'c37',
    codice: '4902',
    nome: 'GARA OTD REGIONE LATINA - FROSINONE (3495)',
    ente: 'ASL Latina',
    regione: 'Lazio',
    citta: 'Latina',
    tipologia: ['OTD'],
    schedaPrescrittiva: '4902 – GARA OTD REGIONE LATINA - FROSINONE (3495)',
    attivoSuViviopen: false,
    note: 'Gara ossigenoterapia Latina e Frosinone.',
    lat: 41.4676,
    lon: 12.9036,
    dataAttivazione: '2025-07-21'
  },
  {
    id: 'c38',
    codice: '4910',
    nome: 'ASL PESCARA OLT 2015',
    ente: 'ASL Pescara',
    regione: 'Abruzzo',
    citta: 'Pescara',
    tipologia: ['OTLT'],
    schedaPrescrittiva: 'ASL PESCARA OLT 2015',
    attivoSuViviopen: false,
    note: 'Ossigenoterapia a lungo termine Pescara.',
    lat: 42.4618,
    lon: 14.2185,
    dataAttivazione: '2025-07-21'
  },
  {
    id: 'c39',
    codice: '4912',
    nome: 'Scheda prescrittiva ASL L\'Aquila 3400',
    ente: 'ASL L\'Aquila',
    regione: 'Abruzzo',
    citta: 'L\'Aquila',
    tipologia: ['OTD'],
    schedaPrescrittiva: '4912 – Scheda prescrittiva ASL L\'Aquila 3400',
    attivoSuViviopen: false,
    note: 'Scheda prescrittiva ossigeno L\'Aquila.',
    lat: 42.3512,
    lon: 13.3984,
    dataAttivazione: '2025-07-21'
  },
  {
    id: 'c40',
    codice: '4970',
    nome: 'Scheda OTD Asl Teramo (70)',
    ente: 'ASL Teramo',
    regione: 'Abruzzo',
    citta: 'Teramo',
    tipologia: ['OTD'],
    schedaPrescrittiva: '4970 – Scheda OTD Asl Teramo (70)',
    attivoSuViviopen: false,
    note: 'Gara OTD ASL Teramo.',
    lat: 42.6585,
    lon: 13.7044,
    dataAttivazione: '2025-07-21'
  },
  {
    id: 'c41',
    codice: '4991',
    nome: 'VTD Vivisol Pisa-Livorno',
    ente: 'Vivisol',
    regione: 'Toscana',
    citta: 'Pisa',
    tipologia: ['VTD'],
    schedaPrescrittiva: '4991 - VTD Vivisol Pisa-Livorno',
    attivoSuViviopen: false,
    note: 'Disegno schede e analisi integrazioni con anagrafe Orfea e competitor (ESTAR Toscana).',
    lat: 43.7200,
    lon: 10.4100,
    dataAttivazione: '2026-09-01'
  },
  {
    id: 'c42',
    codice: '4992',
    nome: 'NED Vivisol Massa Carrara-Versilia-Lucca-Livorno',
    ente: 'Vivisol',
    regione: 'Toscana',
    citta: 'Lucca',
    tipologia: ['NED'],
    schedaPrescrittiva: '4992 - NED Vivisol Massa Carrara-Versilia-Lucca-Livorno',
    attivoSuViviopen: false,
    note: 'Disegno schede e analisi integrazioni con anagrafe Orfea e competitor (ESTAR Toscana).',
    lat: 43.8300,
    lon: 10.5100,
    dataAttivazione: '2026-09-01'
  },
  {
    id: 'c43',
    codice: '4993',
    nome: '4993 - SERVIZIO NED Meyer L.4 (37)',
    ente: 'AOU Meyer Firenze',
    regione: 'Toscana',
    citta: 'Firenze',
    tipologia: ['NED'],
    schedaPrescrittiva: '4993 - SERVIZIO NED Meyer L.4 (37)',
    attivoSuViviopen: false,
    note: 'Ospedale pediatrico Meyer - Servizio NED (ESTAR Toscana - disegno schede e integrazione).',
    lat: 43.7711,
    lon: 11.2486,
    dataAttivazione: '2026-09-01'
  },
  {
    id: 'c44',
    codice: '4896',
    nome: '4896 - SERVICE OTD-VTD AUSL BOLOGNA [3112]',
    ente: 'AUSL Bologna',
    regione: 'Emilia-Romagna',
    citta: 'Bologna',
    tipologia: ['OTD', 'VTD'],
    schedaPrescrittiva: '4896 - SERVICE OTD-VTD AUSL BOLOGNA [3112]',
    attivoSuViviopen: false,
    note: 'Bologna: si sta ancora discutendo per l\'utilizzo VVO o adiweb.',
    lat: 44.4949,
    lon: 11.3426,
    dataAttivazione: 'In discussione'
  },
  {
    id: 'c44_3635',
    codice: '3635',
    nome: '4896 - SERVICE OTD-VTD AUSL BOLOGNA [3635]',
    ente: 'AUSL Bologna',
    regione: 'Emilia-Romagna',
    citta: 'Bologna',
    tipologia: ['OTD', 'VTD'],
    schedaPrescrittiva: '4896 - SERVICE OTD-VTD AUSL BOLOGNA [3635]',
    attivoSuViviopen: false,
    note: 'Bologna Medicair: si sta ancora discutendo per l\'utilizzo VVO o adiweb.',
    lat: 44.4949,
    lon: 11.3426,
    dataAttivazione: 'In discussione'
  },
  {
    id: 'c45',
    codice: '8010',
    nome: 'EX ASL TO 1 - OSSIGENOTERAPIA DOMICILIARE',
    ente: 'ASL Città di Torino',
    regione: 'Piemonte',
    citta: 'Torino',
    tipologia: ['OTD'],
    schedaPrescrittiva: 'EX ASL TO 1 - OSSIGENOTERAPIA DOMICILIARE',
    attivoSuViviopen: false,
    note: 'Ossigeno domiciliare ex ASL TO1.',
    lat: 45.0703,
    lon: 7.6869,
    dataAttivazione: '2025-07-21'
  },
  {
    id: 'c46',
    codice: '8011',
    nome: 'EX ASL TO 2 - OSSIGENOTERAPIA DOMICILIARE',
    ente: 'ASL Città di Torino',
    regione: 'Piemonte',
    citta: 'Torino',
    tipologia: ['OTD'],
    schedaPrescrittiva: 'EX ASL TO 2 - OSSIGENOTERAPIA DOMICILIARE',
    attivoSuViviopen: false,
    note: 'Ossigeno domiciliare ex ASL TO2.',
    lat: 45.0600,
    lon: 7.6900,
    dataAttivazione: '2025-07-21'
  },
  {
    id: 'c47',
    codice: '11000',
    nome: 'Scheda nutrizione piemontese [11000] - SZ NED PIEMONTE [1650]',
    ente: 'ASL Piemonte',
    regione: 'Piemonte',
    citta: 'Torino',
    tipologia: ['NED'],
    schedaPrescrittiva: 'Scheda nutrizione piemontese [11000] - SZ NED PIEMONTE [1650]',
    attivoSuViviopen: false,
    note: 'In attesa di uscita della gara. Già disegnate su VVO.',
    lat: 45.0800,
    lon: 7.6700,
    dataAttivazione: 'In attesa gara'
  },
  {
    id: 'c48',
    codice: '11001',
    nome: "Scheda nutrizione Valle d'Aosta [11001] - ASLAONED [220]",
    ente: "AUSL Valle d'Aosta",
    regione: "Valle d'Aosta",
    citta: 'Aosta',
    tipologia: ['NED'],
    schedaPrescrittiva: "Scheda nutrizione Valle d'Aosta [11001] - ASLAONED [220]",
    attivoSuViviopen: false,
    note: 'In attesa di uscita della gara. Già disegnate su VVO.',
    lat: 45.7389,
    lon: 7.3130,
    dataAttivazione: 'In attesa gara'
  },
  {
    id: 'c49',
    codice: '11002',
    nome: 'Scheda nutrizione piemontese [11002] - ASLCN1NED [216]',
    ente: 'ASL CN1',
    regione: 'Piemonte',
    citta: 'Cuneo',
    tipologia: ['NED'],
    schedaPrescrittiva: 'Scheda nutrizione piemontese [11002] - ASLCN1NED [216]',
    attivoSuViviopen: false,
    note: 'In attesa di uscita della gara. Già disegnate su VVO.',
    lat: 44.3833,
    lon: 7.5500,
    dataAttivazione: 'In attesa gara'
  },
  {
    id: 'c50',
    codice: '11003',
    nome: 'Scheda nutrizione piemontese [11003] - ASLCN2NED [217]',
    ente: 'ASL CN2',
    regione: 'Piemonte',
    citta: 'Alba',
    tipologia: ['NED'],
    schedaPrescrittiva: 'Scheda nutrizione piemontese [11003] - ASLCN2NED [217]',
    attivoSuViviopen: false,
    note: 'In attesa di uscita della gara. Già disegnate su VVO.',
    lat: 44.6999,
    lon: 8.0347,
    dataAttivazione: 'In attesa gara'
  },
  {
    id: 'c51',
    codice: '2942',
    nome: '2942 – ASST CREMONA NUTRIZIONE ENTERALE DOMICILIARE (2942)',
    ente: 'ASST Cremona',
    regione: 'Lombardia',
    citta: 'Cremona',
    tipologia: ['NED'],
    schedaPrescrittiva: '2942 – ASST CREMONA NUTRIZIONE ENTERALE DOMICILIARE (2942)',
    attivoSuViviopen: false,
    note: 'Attivare a settembre. (Lombardia userà Assistant RL da settembre).',
    lat: 45.1332,
    lon: 10.0238,
    dataAttivazione: '2026-09-01'
  },
  {
    id: 'c52',
    codice: '4529',
    nome: '4529 – ASST MANTOVA NUTRIZIONE ENTERALE DOMICILIARE (3323)',
    ente: 'ASST Mantova',
    regione: 'Lombardia',
    citta: 'Mantova',
    tipologia: ['NED'],
    schedaPrescrittiva: '4529 – ASST MANTOVA NUTRIZIONE ENTERALE DOMICILIARE (3323)',
    attivoSuViviopen: false,
    note: 'Attivare a settembre. (Lombardia userà Assistant RL da settembre).',
    lat: 45.1564,
    lon: 10.7911,
    dataAttivazione: '2026-09-01'
  },
  {
    id: 'c53',
    codice: '4228',
    nome: '* Fatt. El: ASST VALLE OLONA NUTRIZIONE PARENTERALE PERSONALIZZATA * [2950] - NED VALLE OLONA [4228]',
    ente: 'ASST Valle Olona',
    regione: 'Lombardia',
    citta: 'Busto Arsizio',
    tipologia: ['NPD'],
    schedaPrescrittiva: 'NED VALLE OLONA [4228]',
    attivoSuViviopen: false,
    note: 'Parenterale personalizzata Valle Olona.',
    lat: 45.6121,
    lon: 8.8515,
    dataAttivazione: '2025-07-21'
  },
  {
    id: 'c54',
    codice: '4531',
    nome: '4531 – ASST PAVIA NUTRIZIONE ENTERALE DOMICILIARE (3340)',
    ente: 'ASST Pavia',
    regione: 'Lombardia',
    citta: 'Pavia',
    tipologia: ['NED'],
    schedaPrescrittiva: '4531 – ASST PAVIA NUTRIZIONE ENTERALE DOMICILIARE (3340)',
    attivoSuViviopen: false,
    note: 'Attivare da settembre. (Lombardia userà Assistant RL da settembre).',
    lat: 45.1850,
    lon: 9.1559,
    dataAttivazione: '2026-09-01'
  },
  {
    id: 'c55',
    codice: '4540',
    nome: '4540 – ASST OVEST MILANESE NUTRIZIONE ENTERALE DOMICILIARE (2905)',
    ente: 'ASST Ovest Milanese',
    regione: 'Lombardia',
    citta: 'Legnano',
    tipologia: ['NED'],
    schedaPrescrittiva: '4540 – ASST OVEST MILANESE NUTRIZIONE ENTERALE DOMICILIARE (2905)',
    attivoSuViviopen: false,
    note: 'Attivare da settembre. (Lombardia userà Assistant RL da settembre).',
    lat: 45.5946,
    lon: 8.9103,
    dataAttivazione: '2026-09-01'
  },
  {
    id: 'c56',
    codice: '4541',
    nome: '4541 – ASST RHODENSE NUTRIZIONE ENTERALE DOMICILIARE (3023)',
    ente: 'ASST Rhodense',
    regione: 'Lombardia',
    citta: 'Rho',
    tipologia: ['NED'],
    schedaPrescrittiva: '4541 – ASST RHODENSE NUTRIZIONE ENTERALE DOMICILIARE (3023)',
    attivoSuViviopen: false,
    note: 'Attivare da settembre. (Lombardia userà Assistant RL da settembre).',
    lat: 45.5292,
    lon: 9.0416,
    dataAttivazione: '2026-09-01'
  },
  {
    id: 'c57',
    codice: '4545',
    nome: '4545 – ARIA_ ASST SETTE LAGHI NUTRIZIONE ENTERALE DOMICILIARE (2946)',
    ente: 'ASST Sette Laghi',
    regione: 'Lombardia',
    citta: 'Varese',
    tipologia: ['NED'],
    schedaPrescrittiva: '4545 – ARIA_ ASST SETTE LAGHI NUTRIZIONE ENTERALE DOMICILIARE (2946)',
    attivoSuViviopen: false,
    note: 'Attivare da settembre. (Lombardia userà Assistant RL da settembre).',
    lat: 45.8167,
    lon: 8.8250,
    dataAttivazione: '2026-09-01'
  },
  {
    id: 'c58',
    codice: '4542',
    nome: 'ASST VALLE OLONA NUTRIZIONE ENTERALE DOMICILIARE (2972)',
    ente: 'ASST Valle Olona',
    regione: 'Lombardia',
    citta: 'Busto Arsizio',
    tipologia: ['NED'],
    schedaPrescrittiva: 'ASST VALLE OLONA NUTRIZIONE ENTERALE DOMICILIARE (2972)',
    attivoSuViviopen: false,
    note: 'Attivare da settembre. (Lombardia userà Assistant RL da settembre).',
    lat: 45.6200,
    lon: 8.8600,
    dataAttivazione: '2026-09-01'
  },
  {
    id: 'c59',
    codice: '2030',
    nome: '2030 - ASST PAVIA- scheda prescrittiva parenterale personalizzata (2910)',
    ente: 'ASST Pavia',
    regione: 'Lombardia',
    citta: 'Pavia',
    tipologia: ['NPD'],
    schedaPrescrittiva: '2030 - ASST PAVIA- scheda prescrittiva parenterale personalizzata (2910)',
    attivoSuViviopen: false,
    note: 'Parenterale personalizzata Pavia ASST.',
    lat: 45.1950,
    lon: 9.1450,
    dataAttivazione: '2025-07-21'
  },
  {
    id: 'c60',
    codice: '2036',
    nome: '2036 - * Fatt. El: ASST RHODENSE + OVEST MILANESE NUTRIZIONE PARENTERALE PERSONALIZZATA (2908)',
    ente: 'ASST Rhodense + Ovest Milanese',
    regione: 'Lombardia',
    citta: 'Rho',
    tipologia: ['NPD'],
    schedaPrescrittiva: '2036 - * Fatt. El: ASST RHODENSE + OVEST MILANESE NUTRIZIONE PARENTERALE PERSONALIZZATA (2908)',
    attivoSuViviopen: false,
    note: 'Parenterale personalizzata combinata Rhodense/Ovest Milanese.',
    lat: 45.5350,
    lon: 9.0300,
    dataAttivazione: '2025-07-21'
  },
  {
    id: 'c61',
    codice: '9000',
    nome: '9000 – ACCORDO QUADRO VTD LOTTO 1 BA (2907)',
    ente: 'ASL Bari',
    regione: 'Puglia',
    citta: 'Bari',
    tipologia: ['VTD'],
    schedaPrescrittiva: '9000 – ACCORDO QUADRO VTD LOTTO 1 BA (2907)',
    attivoSuViviopen: false,
    note: 'Accordo quadro VTD lotto 1 Bari.',
    lat: 41.1200,
    lon: 16.8600,
    dataAttivazione: '2025-07-21'
  },
  {
    id: 'c62',
    codice: '9001',
    nome: '9001 – ACCORDO QUADRO VTD LOTTO 3 BR (2904)',
    ente: 'ASL Brindisi',
    regione: 'Puglia',
    citta: 'Brindisi',
    tipologia: ['VTD'],
    schedaPrescrittiva: '9001 – ACCORDO QUADRO VTD LOTTO 3 BR (2904)',
    attivoSuViviopen: false,
    note: 'Accordo quadro VTD lotto 3 Brindisi.',
    lat: 40.6327,
    lon: 17.9418,
    dataAttivazione: '2025-07-21'
  },
  {
    id: 'c63',
    codice: '9002',
    nome: '9002 – ACCORDO QUADRO VTD LOTTO 5 LE (2901)',
    ente: 'ASL Lecce',
    regione: 'Puglia',
    citta: 'Lecce',
    tipologia: ['VTD'],
    schedaPrescrittiva: '9002 – ACCORDO QUADRO VTD LOTTO 5 LE (2901)',
    attivoSuViviopen: false,
    note: 'Accordo quadro VTD lotto 5 Lecce.',
    lat: 40.3500,
    lon: 18.1800,
    dataAttivazione: '2025-07-21'
  },
  {
    id: 'c64',
    codice: '9003',
    nome: '9003 – ACCORDO QUADRO VTD LOTTO 6 TA (2947)',
    ente: 'ASL Taranto',
    regione: 'Puglia',
    citta: 'Taranto',
    tipologia: ['VTD'],
    schedaPrescrittiva: '9003 – ACCORDO QUADRO VTD LOTTO 6 TA (2947)',
    attivoSuViviopen: false,
    note: 'Accordo quadro VTD lotto 6 Taranto.',
    lat: 40.4643,
    lon: 17.2470,
    dataAttivazione: '2025-07-21'
  },
  {
    id: 'c65',
    codice: '9004',
    nome: '9004 – ACCORDO QUADRO VTD LOTTO 4 FG (2902)',
    ente: 'ASL Foggia',
    regione: 'Puglia',
    citta: 'Foggia',
    tipologia: ['VTD'],
    schedaPrescrittiva: '9004 – ACCORDO QUADRO VTD LOTTO 4 FG (2902)',
    attivoSuViviopen: false,
    note: 'Accordo quadro VTD lotto 4 Foggia.',
    lat: 41.4584,
    lon: 15.5446,
    dataAttivazione: '2025-07-21'
  },
  {
    id: 'c66',
    codice: '9005',
    nome: '9005 – ACCORDO QUADRO VTD LOTTO 2 BAT (2953)',
    ente: 'ASL Barletta-Andria-Trani',
    regione: 'Puglia',
    citta: 'Barletta',
    tipologia: ['VTD'],
    schedaPrescrittiva: '9005 – ACCORDO QUADRO VTD LOTTO 2 BAT (2953)',
    attivoSuViviopen: false,
    note: 'Accordo quadro VTD lotto 2 BAT.',
    lat: 41.3184,
    lon: 16.2764,
    dataAttivazione: '2025-07-21'
  },
  {
    id: 'c67',
    codice: '1042',
    nome: '1042 – Gara Nutrizione Artificiale Domiciliare ASL ROMA 2 (3185)',
    ente: 'ASL Roma 2',
    regione: 'Lazio',
    citta: 'Roma',
    tipologia: ['NAD'],
    schedaPrescrittiva: '1042 – Gara Nutrizione Artificiale Domiciliare ASL ROMA 2 (3185)',
    attivoSuViviopen: false,
    note: 'Gara Nutrizione Artificiale Domiciliare Roma 2.',
    lat: 41.8800,
    lon: 12.5200,
    dataAttivazione: '2025-07-21'
  },
  {
    id: 'c68',
    codice: '8013',
    nome: '8013 – GARA VTD REGIONE LAZIO (3489)',
    ente: 'Regione Lazio',
    regione: 'Lazio',
    citta: 'Roma',
    tipologia: ['VTD'],
    schedaPrescrittiva: '8013 – GARA VTD REGIONE LAZIO (3489)',
    attivoSuViviopen: false,
    note: 'Gara ventiloterapia domiciliare Regione Lazio.',
    lat: 41.9100,
    lon: 12.4900,
    dataAttivazione: '2025-07-21'
  },
  {
    id: 'c69',
    codice: '8023',
    nome: 'Scheda ventiloterapia domiciliare accordo quadro Aquila (2762)',
    ente: 'ASL L\'Aquila',
    regione: 'Abruzzo',
    citta: 'L\'Aquila',
    tipologia: ['VTD'],
    schedaPrescrittiva: 'Scheda ventiloterapia domiciliare accordo quadro Aquila (2762)',
    attivoSuViviopen: false,
    note: 'Accordo quadro ventiloterapia L\'Aquila.',
    lat: 42.3600,
    lon: 13.4100,
    dataAttivazione: '2025-07-21'
  },
  {
    id: 'c70',
    codice: '8024',
    nome: 'Scheda ventiloterapia domiciliare accordo quadro Teramo',
    ente: 'ASL Teramo',
    regione: 'Abruzzo',
    citta: 'Teramo',
    tipologia: ['VTD'],
    schedaPrescrittiva: 'Scheda ventiloterapia domiciliare accordo quadro Teramo',
    attivoSuViviopen: false,
    note: 'Accordo quadro ventiloterapia Teramo.',
    lat: 42.6650,
    lon: 13.7150,
    dataAttivazione: '2025-07-21'
  },
  {
    id: 'c71',
    codice: '8025',
    nome: 'Scheda ventiloterapia domiciliare accordo quadro Pescara',
    ente: 'ASL Pescara',
    regione: 'Abruzzo',
    citta: 'Pescara',
    tipologia: ['VTD'],
    schedaPrescrittiva: 'Scheda ventiloterapia domiciliare accordo quadro Pescara',
    attivoSuViviopen: false,
    note: 'Accordo quadro ventiloterapia Pescara.',
    lat: 42.4550,
    lon: 14.2250,
    dataAttivazione: '2025-07-21'
  },
  {
    id: 'c72',
    codice: '8025',
    nome: 'Scheda ventiloterapia domiciliare accordo quadro Chieti',
    ente: 'ASL Chieti',
    regione: 'Abruzzo',
    citta: 'Chieti',
    tipologia: ['VTD'],
    schedaPrescrittiva: 'Scheda ventiloterapia domiciliare accordo quadro Chieti',
    attivoSuViviopen: false,
    note: 'Accordo quadro ventiloterapia Chieti.',
    lat: 42.3510,
    lon: 14.1675,
    dataAttivazione: '2025-07-21'
  },
  {
    id: 'c_consociata_2033',
    codice: '2033',
    nome: '2033 - ASL NA 1 SERVIZIO LOGISTICO E CONSEGNA DOMICILIARE NUTRIZIONE ARTIFICIALE',
    ente: 'ASL Napoli 1 Centro',
    regione: 'Campania',
    citta: 'Napoli',
    tipologia: ['NED', 'NAD'],
    schedaPrescrittiva: '2033 - ASL NA 1 - SERVIZIO LOGISTICO E CONSEGNA DOMICILIARE NUTRIZIONE ARTIFICIALE',
    attivoSuViviopen: true,
    note: 'Consociate: Già attiva in produzione.',
    lat: 40.8518,
    lon: 14.2681,
    dataAttivazione: '2025-01-01',
    area: 'ALTRE AREE'
  },
  {
    id: 'c_csc_2800',
    codice: '2800',
    nome: 'CSC (ventilazione) - Gorizia',
    ente: 'Azienda Sanitaria Universitaria Giuliano Isontina (ASUGI)',
    regione: 'Friuli-Venezia Giulia',
    citta: 'Gorizia',
    tipologia: ['VTD'],
    schedaPrescrittiva: '2800 - CSC (ventilazione) [2503]',
    attivoSuViviopen: true,
    note: 'Field Gorizia - CSC Ventilazione. Attivata 9 Febbraio 2026.',
    lat: 45.9402,
    lon: 13.6217,
    dataAttivazione: '2026-02-09',
    area: 'DVCN AREA CENTRO'
  },
  {
    id: 'c_csc_2850',
    codice: '2850',
    nome: 'CSC (Cough Assist e/o Aspiratore) - Gorizia',
    ente: 'Azienda Sanitaria Universitaria Giuliano Isontina (ASUGI)',
    regione: 'Friuli-Venezia Giulia',
    citta: 'Gorizia',
    tipologia: ['VTD'],
    schedaPrescrittiva: '2850 - CSC (Cough Assist e/o Aspiratore) [2503]',
    attivoSuViviopen: true,
    note: 'Field Gorizia - CSC Cough Assist e/o Aspiratore. Attivata 9 Febbraio 2026.',
    lat: 45.9402,
    lon: 13.6217,
    dataAttivazione: '2026-02-09',
    area: 'DVCN AREA CENTRO'
  },
  {
    id: 'c_csc_2900',
    codice: '2900',
    nome: 'CSC (ossigenoterapia) - Gorizia',
    ente: 'Azienda Sanitaria Universitaria Giuliano Isontina (ASUGI)',
    regione: 'Friuli-Venezia Giulia',
    citta: 'Gorizia',
    tipologia: ['OTD'],
    schedaPrescrittiva: '2900 - CSC (ossigenoterapia) [2503]',
    attivoSuViviopen: true,
    note: 'Field Gorizia - CSC Ossigenoterapia. Attivata 9 Febbraio 2026.',
    lat: 45.9402,
    lon: 13.6217,
    dataAttivazione: '2026-02-09',
    area: 'DVCN AREA CENTRO'
  },
  {
    id: 'c_csc_3800',
    codice: '3800',
    nome: 'CONTRATTO CSC ASS2 [2504] Ventilazione',
    ente: 'Azienda Sanitaria Universitaria Giuliano Isontina (ASUGI)',
    regione: 'Friuli-Venezia Giulia',
    citta: 'Gorizia',
    tipologia: ['VTD'],
    schedaPrescrittiva: '3800 - CONTRATTO CSC ASS2 [2504] Ventilazione',
    attivoSuViviopen: true,
    note: 'Field Gorizia - Contratto CSC ASS2 Ventilazione. Attivata 9 Febbraio 2026.',
    lat: 45.9402,
    lon: 13.6217,
    dataAttivazione: '2026-02-09',
    area: 'DVCN AREA CENTRO'
  },
  {
    id: 'c_csc_3850',
    codice: '3850',
    nome: 'CONTRATTO CSC ASS2 [2504] Cough Assist e/o Aspiratore',
    ente: 'Azienda Sanitaria Universitaria Giuliano Isontina (ASUGI)',
    regione: 'Friuli-Venezia Giulia',
    citta: 'Gorizia',
    tipologia: ['VTD'],
    schedaPrescrittiva: '3850 - CONTRATTO CSC ASS2 [2504] Cough Assist e/o Aspiratore',
    attivoSuViviopen: true,
    note: 'Field Gorizia - Contratto CSC ASS2 Cough Assist e/o Aspiratore. Attivata 9 Febbraio 2026.',
    lat: 45.9402,
    lon: 13.6217,
    dataAttivazione: '2026-02-09',
    area: 'DVCN AREA CENTRO'
  },
  {
    id: 'c_csc_3900',
    codice: '3900',
    nome: 'CONTRATTO CSC ASS2 [2504] Ossigenoterapia',
    ente: 'Azienda Sanitaria Universitaria Giuliano Isontina (ASUGI)',
    regione: 'Friuli-Venezia Giulia',
    citta: 'Gorizia',
    tipologia: ['OTD'],
    schedaPrescrittiva: '3900 - CONTRATTO CSC ASS2 [2504] Ossigenoterapia',
    attivoSuViviopen: true,
    note: 'Field Gorizia - Contratto CSC ASS2 Ossigenoterapia. Attivata 9 Febbraio 2026.',
    lat: 45.9402,
    lon: 13.6217,
    dataAttivazione: '2026-02-09',
    area: 'DVCN AREA CENTRO'
  }
];

export function getContractArea(codice: string, nome: string): 'DVCN AREA CENTRO' | 'DVNO AREA NORD' | 'DVCS AREA SUD' | 'ALTRE AREE' {
  const code = (codice || '').trim();
  const name = (nome || '').toUpperCase();
  
  const centroCodes = [
    '2240', '2937',
    '2800', '2850', '2900',
    '3800', '3850', '3900', '2504',
    '5588', '2701',
    '7079', '2809',
    '1035', '251',
    '1040', '2689',
    '4980', '4981', '4982', '4983', '4984',
    '4990', '4991', '4992', '4993', '37',
    '4895', '3111',
    '4896', '3112', '3635',
    '4898', '3115',
    '2141', '3096',
    '2142', '3097',
    '2143', '3098',
    '2144', '3099',
    '2145', '3539',
    '4899', '3328',
    '4994', '3381',
    '4995', '3382', '3589'
  ];

  const nordCodes = [
    '8010', '8011',
    '11000', '11001', '11002', '11003', '1650', '220', '216', '217',
    '2942',
    '4529', '3323',
    '4530', '3324',
    '4532', '3344',
    '4535', '3082',
    '4536', '3370',
    '4228', '2950',
    '4531', '3340',
    '4540', '2905',
    '4541', '3023',
    '4545', '2946',
    '4542', '2972',
    '2030', '2910',
    '2036', '2908'
  ];

  const sudCodes = [
    '7107', '3269',
    '7108', '3270',
    '9000', '2907',
    '9001', '2904',
    '9002', '2901',
    '9003', '2947',
    '9004', '2902',
    '9005', '2953',
    '5903', '3182',
    '5904', '3183',
    '963',
    '1042', '3185',
    '4902', '3495',
    '8013', '3489',
    '4910',
    '4912', '3400',
    '4970', '70',
    '8023', '2762',
    '8024',
    '8025'
  ];

  if (centroCodes.includes(code)) {
    return 'DVCN AREA CENTRO';
  }

  if (nordCodes.includes(code)) {
    return 'DVNO AREA NORD';
  }

  if (sudCodes.includes(code)) {
    return 'DVCS AREA SUD';
  }

  if (
    name.includes('PIACENZA') ||
    name.includes('ASCOLI') ||
    name.includes('TRENTO') ||
    name.includes('DOLOMITI') ||
    name.includes('FRIULI')
  ) {
    return 'DVCN AREA CENTRO';
  }
  
  if (
    name.includes('EX ASL TO') ||
    name.includes('PIEMONTESE') ||
    name.includes('ASST CREMONA') ||
    name.includes('ASST MANTOVA') ||
    name.includes('ASST CREMA') ||
    name.includes('ASST LARIANA') ||
    name.includes('ASST LODI') ||
    name.includes('ASST MELEGNANO') ||
    name.includes('VALLE OLONA') ||
    name.includes('ASST PAVIA') ||
    name.includes('OVEST MILANESE') ||
    name.includes('ASST RHODENSE') ||
    name.includes('SETTE LAGHI') ||
    name.includes('LOMBARDIA') ||
    name.includes('PIEMONTE') ||
    name.includes('AOSTA') ||
    name.includes("VALLE D'AOSTA")
  ) {
    return 'DVNO AREA NORD';
  }

  if (
    name.includes('INNOVAPUGLIA') ||
    name.includes('VTD LOTTO 1 BA') ||
    name.includes('VTD LOTTO 3 BR') ||
    name.includes('VTD LOTTO 5 LE') ||
    name.includes('VTD LOTTO 6 TA') ||
    name.includes('VTD LOTTO 4 FG') ||
    name.includes('VTD LOTTO 2 BAT') ||
    name.includes('NUORO') ||
    name.includes('LANUSEI') ||
    name.includes('SANLURI') ||
    name.includes('CARBONIA') ||
    name.includes('DIAGNOSI DOMICILIARE') ||
    name.includes('ROMA 2') ||
    name.includes('LATINA') ||
    name.includes('FROSINONE') ||
    name.includes('REGIONE LAZIO') ||
    name.includes('LAZIO') ||
    name.includes('PESCARA') ||
    name.includes('L\'AQUILA') ||
    name.includes('TERAMO') ||
    name.includes('CHIETI') ||
    name.includes('ABRUZZO') ||
    name.includes('PUGLIA') ||
    name.includes('SARDENGA') ||
    name.includes('SARDEGNA')
  ) {
    return 'DVCS AREA SUD';
  }

  if (
    name.includes('CSC') ||
    name.includes('SAN DONA') ||
    name.includes('DOLOMITI') ||
    name.includes('COUGH ASSIST') ||
    name.includes('INRCA ANCONA') ||
    name.includes('OSPEDALI RIUNITI ANCONA') ||
    name.includes('LUCCA') ||
    name.includes('VERSILIA') ||
    name.includes('MASSA CARRARA') ||
    name.includes('PISA') ||
    name.includes('MEYER') ||
    name.includes('FERRARA') ||
    name.includes('BOLOGNA') ||
    name.includes('LIGURIA') ||
    name.includes('CHIAVARESE') ||
    name.includes('UMBRIA')
  ) {
    return 'DVCN AREA CENTRO';
  }

  return 'ALTRE AREE';
}

