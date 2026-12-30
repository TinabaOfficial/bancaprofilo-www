/** FI e DDS dicembre 2026, pagine 4–5. Percentuali annue nominali lorde. */
export interface DepositRateRow {
  months: number;
  start: number;
  premium: number;
  salaryBonus: number;
}

export const depositRateOptions = [
  { months: 3, start: 3, premium: 3, salaryBonus: 0 },
  { months: 6, start: 2.5, premium: 3, salaryBonus: 0.5 },
  { months: 12, start: 3, premium: 3.5, salaryBonus: 0.5 },
  { months: 18, start: 2, premium: 2.55, salaryBonus: 0 },
  { months: 24, start: 2, premium: 2.55, salaryBonus: 0 },
] as const;

export type DepositProfile = 'start' | 'premium';
export const depositOffer = {
  minimum: 1000,
  maximum: { start: 10000000, premium: 5000000 },
  withholding: 0.26,
  annualStamp: 0.002,
  validFrom: '2026-12-09',
  deadline: '2027-01-12',
  salaryDeadline: '2027-03-12',
} as const;

export function formatDepositDate(date: string) {
  return new Intl.DateTimeFormat('it-IT', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
}

export function formatDepositRate(rate: number) {
  return `${rate.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;
}

/** Interesse netto della ritenuta, come nel simulatore Promo Casa; bollo separato. */
export function estimateDeposit(amount: number, months: number, profile: DepositProfile, salary: boolean) {
  const option = depositRateOptions.find(rate => rate.months === months);
  if (!option || !['start', 'premium'].includes(profile)
    || !Number.isFinite(amount) || amount < depositOffer.minimum
    || amount > depositOffer.maximum[profile]) return null;

  const annualRate = option[profile] + (salary ? option.salaryBonus : 0);
  const years = months / 12;
  const gross = amount * annualRate / 100 * years;
  const tax = gross * depositOffer.withholding;
  const stamp = amount * depositOffer.annualStamp * years;
  return { annualRate, gross, tax, stamp, net: gross - tax, bonus: salary ? option.salaryBonus : 0 };
}
