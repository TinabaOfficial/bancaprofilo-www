/** FI e DDS novembre 2026, pagine 4–5. Percentuali annue nominali lorde. */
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
  deadline: '2026-12-09',
} as const;

export function formatDepositRate(rate: number) {
  return `${rate.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;
}

/** Stima didattica: interesse semplice, mesi/12, capitale costante, nessuno svincolo. */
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
  return { annualRate, gross, tax, stamp, net: gross - tax - stamp, bonus: salary ? option.salaryBonus : 0 };
}
