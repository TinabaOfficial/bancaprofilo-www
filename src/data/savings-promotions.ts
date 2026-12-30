import { depositOffer, depositRateOptions } from './deposit-offer';

/** Contenuto promozionale separato dai testi permanenti della vetrina.
 * Ogni nuova iniziativa richiede dati e condizioni approvati.
 * Le date sono incluse nel filtro al momento della build statica.
 */
export interface SavingsPromotion {
  id: string;
  product: string;
  label: string;
  lead: string;
  rate: number;
  rateLabel: string;
  description: string;
  validFrom: string;
  validUntil: string;
  note: string;
  href: string;
  action: string;
}

const maximumRate = Math.max(...depositRateOptions.map(row => row.premium + row.salaryBonus));

export const savingsPromotions: readonly SavingsPromotion[] = [
  {
    id: 'deposito-stipendio-dicembre-2026',
    product: 'Conto Deposito',
    label: 'Promozione in corso',
    lead: 'Fino al',
    rate: maximumRate,
    rateLabel: 'annuo lordo',
    description: 'Con la Membership Premium, vincolo a 12 mesi e accredito dello stipendio secondo le condizioni della promozione.',
    validFrom: depositOffer.validFrom,
    validUntil: depositOffer.deadline,
    note: 'Salvo esaurimento del plafond. Imposta di bollo a carico del cliente.',
    href: '/privati/risparmi/conto-deposito/#tassi',
    action: 'Scopri tassi e condizioni',
  },
];

export function getActiveSavingsPromotions(at: Date = new Date()): readonly SavingsPromotion[] {
  const date = at.toISOString().slice(0, 10);
  return savingsPromotions.filter(promotion => date >= promotion.validFrom && date <= promotion.validUntil);
}
