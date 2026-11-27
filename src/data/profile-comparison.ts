import { profiles } from './profiles';
import { siteConfig } from '../config/site';

export interface ComparisonRow {
    label: string;
    values: string[];
    note?: string;
}
export interface ComparisonCategory {
    id: string;
    title: string;
    rows: ComparisonRow[];
}

// Riusa i costi dei profili: il confronto non mantiene un secondo listino.
function cost(profileId: string, label: string): string {
    const value = profiles.find(profile => profile.id === profileId)?.costs
        .flatMap(group => group.rows).find(([name]) => name === label)?.[1];
    if (!value) throw new Error(`Costo mancante: ${profileId} / ${label}`);
    return value;
}
function sameCost(label: string): string[] {
    return profiles.map(profile => cost(profile.id, label));
}

export const comparisonPrices = [
    `${cost('start', 'Attivazione e canone del profilo')} / mese`,
    `${cost('premium', 'Pagamento annuale')} oppure ${cost('premium', 'Pagamento mensile')}`,
    `${cost('minorenni', 'Attivazione e canone del profilo')} / mese`,
];

export const comparisonCostDisplay = [
    { amount: '0 €', period: '/ mese', alternative: '' },
    { amount: '49,99 €', period: '/anno', alternative: 'oppure 5,99 €/mese' },
    { amount: '0 €', period: '/ mese', alternative: '' },
];

export const comparisonHighlights: ComparisonRow[] = [
    { label: 'A chi si rivolge', values: ['Maggiorenni', 'Maggiorenni', '12–17 anni · con tutore'] },
    { label: 'Operatività bancaria', values: ['Con limiti', 'Limiti maggiorati', 'Limiti dedicati'] },
    { label: 'Conto Deposito', values: ['Fino al 3% annuo lordo', 'Fino al 4% annuo lordo', 'Non disponibile'], note: 'deposito' },
    { label: 'Bonus Invita un amico', values: ['10 € per chi invita', '20 € per chi invita', '10 € per chi invita'], note: 'invito' },
    { label: 'Power', values: ['Fino a 100 €/anno', 'Fino a 200 €/anno · prima ricarica inclusa', 'Non disponibile'] },
    { label: 'Conto Titoli', values: ['0,20% per operazione', '0,17% per operazione', 'Non disponibile'] },
    { label: 'Sconti sui brand', values: ['Non inclusi', 'Oltre 500 brand', 'Non inclusi'] },
    { label: 'Raccolte Fondi', values: ['Con limiti', 'Illimitate e gratuite', 'Non disponibili'] },
    { label: 'Assistenza', values: ['Via App', 'Appuntamento telefonico con operatore', 'Via App'] },
    { label: 'Parental control', values: ['Non previsto', 'Non previsto', 'Incluso'] },
];

export const comparisonOffers = [
    {
        id: 'deposito', title: 'Conto Deposito · fino al 09/12/2026',
        text: 'Tassi annui lordi: a 3 mesi 3% per Start e Premium; a 6 mesi 2,50% Start e 3% Premium; a 12 mesi 3% Start e 3,50% Premium. Con accredito stipendio, +0,50 punti a 6 e 12 mesi: fino al 3,50% Start e 4% Premium. Minimo 1.000 €. Vincoli dall’11/11 al 09/12/2026, salvo plafond. Primo stipendio entro il 09/02/2027, almeno 4 accrediti nel periodo e nessuno svincolo totale anticipato. Premium da mantenere fino a scadenza. Bollo a carico del cliente.',
        href: siteConfig.destinations.depositoNovembre,
    },
    {
        id: 'invito', title: 'Invita un amico · fino al 30/11/2026',
        text: 'Bonus per chi invita: 10 € Start o Minorenni, 20 € Premium; 10 € all’amico invitato. Codice da inserire alla prima apertura e ricarica di almeno 20 € entro 30 giorni dall’attivazione. Salvo plafond e altri requisiti; bonus utilizzabili presso esercenti e servizi previsti dal regolamento.',
        href: siteConfig.destinations.inviteRegulations,
    },
    {
        id: 'premium', title: 'Premium annuale · fino al 09/12/2026',
        text: '25 € di sconto sulla prima attivazione annuale con codice VALOREPREMIUM: 24,99 € anziché 49,99 €. Rinnovi a 49,99 €/anno; alternativa ordinaria a 5,99 €/mese. Esclusi precedenti beneficiari del cashback Premium da 49,99 € di agosto–ottobre 2026. Non cumulabile con altre agevolazioni sulla stessa membership. Salvo plafond.',
        href: siteConfig.destinations.premiumRegulations,
    },
    {
        id: 'cashback', title: 'Cashback Premium · fino al 30/11/2026',
        text: 'Fino a 2 € al mese: 1 € con accredito stipendio e 1 € con almeno due addebiti diretti nel mese. Valido con membership attiva, salvo plafond e requisiti del regolamento. Il cashback è un accredito separato dal canone.',
        href: siteConfig.destinations.premiumRegulations,
    },
];

export const comparisonCategories: ComparisonCategory[] = [
    {
        id: 'app-conto', title: 'App e conto', rows: [
            { label: 'Attivazione', values: [cost('start', 'Attivazione e canone del profilo'), cost('premium', 'Attivazione della membership'), cost('minorenni', 'Attivazione e canone del profilo')] },
            { label: 'Conto con IBAN italiano', values: ['Incluso', 'Incluso', 'Incluso'] },
            { label: 'Trasferimenti tra contatti Tinaba', values: [cost('start', 'Trasferimenti tra utenti Tinaba'), '0 €', cost('minorenni', 'Trasferimenti tra utenti Tinaba')] },
            { label: 'Bonifici SEPA', values: [cost('start', 'Bonifici SEPA ordinari e istantanei'), cost('premium', 'Bonifici SEPA ordinari e istantanei'), cost('minorenni', 'Bonifici SEPA')] },
            { label: 'Limite per singolo bonifico', values: sameCost('Bonifico singolo') },
            { label: 'Limite giornaliero dei bonifici', values: sameCost('Bonifici: limite cumulativo giornaliero') },
            { label: 'Ricarica conto da carta esterna', values: [cost('start', 'Ricarica Wallet da carta esterna'), cost('premium', 'Ricarica Wallet da carta esterna'), cost('minorenni', 'Ricarica Wallet da carta')] },
            { label: 'Domiciliazione delle utenze', values: ['Disponibile', 'Disponibile', 'Disponibile'] },
        ],
    },
    {
        id: 'carta-pagamenti', title: 'Carta e pagamenti', rows: [
            { label: 'Carta Mastercard virtuale', values: [cost('start', 'Rilascio carta virtuale Base'), cost('premium', 'Rilascio carta virtuale Base / fisica Base').split(' / ')[0], `${cost('minorenni', 'Rilascio carta Base')} · carta Base`] },
            { label: 'Carta Mastercard fisica', values: [cost('start', 'Rilascio carta fisica Base'), cost('premium', 'Rilascio carta virtuale Base / fisica Base').split(' / ')[1], cost('minorenni', 'Rilascio carta Base')] },
            { label: 'Ricarica carta', values: [cost('start', 'Ricarica carta'), cost('premium', 'Ricarica carta'), cost('minorenni', 'Ricarica carta da App/Wallet Tinaba')] },
            { label: 'Prelievi area euro e paesi equiparati', values: sameCost('Prelievi area euro e paesi equiparati dal foglio informativo') },
            { label: 'Prelievi area extra euro', values: sameCost('Prelievi area extra euro') },
            { label: 'CBILL, PagoPA, MAV e RAV', values: [cost('start', 'CBILL, PagoPA, MAV e RAV'), cost('premium', 'CBILL, PagoPA, MAV e RAV'), 'Consulta le condizioni per minorenni'] },
            { label: 'Pagamenti con wallet compatibili', values: ['Disponibili', 'Disponibili', 'Secondo requisiti del wallet e limiti del tutore'] },
            { label: 'Buoni regalo e ricariche telefoniche', values: ['Disponibili', 'Disponibili', 'Disponibilità da verificare in App'] },
        ],
    },
    {
        id: 'condivisione', title: 'Condivisione e raccolte', rows: [
            { label: 'Gruppi e spese condivise', values: ['Disponibili', 'Disponibili', 'Disponibili con limiti del tutore'] },
            { label: 'Raccolte Flash', values: ['Disponibili', 'Disponibili', 'Secondo funzioni disponibili in App'] },
            { label: 'Raccolte Fondi', values: ['Con limiti', 'Illimitate e gratuite', 'Non disponibili'] },
            { label: 'Donazioni', values: ['Disponibili', 'Disponibili', 'Secondo funzioni disponibili in App'] },
        ],
    },
    {
        id: 'risparmio', title: 'Risparmio', rows: [
            { label: 'Conto Deposito', values: ['Fino al 3% annuo lordo', 'Fino al 4% annuo lordo', 'Non disponibile'], note: 'deposito' },
            { label: 'Salvadanaio', values: ['Disponibile', 'Disponibile', 'Disponibile'] },
        ],
    },
    {
        id: 'investimenti', title: 'Investimenti', rows: [
            { label: 'RoboAdvisor e PAC', values: ['Disponibili', 'Disponibili', 'Non disponibili'] },
            {
                label: 'Conto Titoli · commissioni di negoziazione',
                values: [
                    '0,20% · min. 9,90 €, max 24,99 € per operazione',
                    '0,17% · min. 5,90 €, max 14,99 € per operazione',
                    'Non disponibile',
                ],
            },
            { label: 'Acquisto e vendita Cripto con CheckSig', values: ['Commissioni del servizio', 'Commissioni agevolate', 'Non disponibili'] },
        ],
    },
];
