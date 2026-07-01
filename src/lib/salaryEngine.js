// Salary / in-hand pay calculation engine — FY 2025-26 & FY 2026-27 (AY 2026-27 / 2027-28)
// Slabs unchanged between the two years per Budget 2026. Keep this file the single
// source of truth for numbers; UI components should never hardcode a rate.

export const ASSUMPTIONS = {
  standardDeduction: 75000, // salaried/pensioners, both years
  rebate87A: {
    newRegime: { maxTaxableIncome: 1200000, maxRebate: 60000 },
    oldRegime: { maxTaxableIncome: 500000, maxRebate: 12500 },
  },
  cessRate: 0.04,
  epfEmployeeRate: 0.12, // on basic (+DA, ignored here) up to statutory wage ceiling
  epfWageCeiling: 15000, // monthly; many employers apply 12% on full basic anyway — see uiOptions
  defaultProfessionalTaxMonthly: 200, // most states; a few are 0 or slightly different
};

const newRegimeSlabs = [
  { upto: 400000, rate: 0 },
  { upto: 800000, rate: 0.05 },
  { upto: 1200000, rate: 0.1 },
  { upto: 1600000, rate: 0.15 },
  { upto: 2000000, rate: 0.2 },
  { upto: 2400000, rate: 0.25 },
  { upto: Infinity, rate: 0.3 },
];

const oldRegimeSlabs = [
  { upto: 250000, rate: 0 },
  { upto: 500000, rate: 0.05 },
  { upto: 1000000, rate: 0.2 },
  { upto: Infinity, rate: 0.3 },
];

function taxFromSlabs(taxableIncome, slabs) {
  let tax = 0;
  let lastCap = 0;
  for (const slab of slabs) {
    if (taxableIncome > lastCap) {
      const amountInSlab = Math.min(taxableIncome, slab.upto) - lastCap;
      tax += amountInSlab * slab.rate;
      lastCap = slab.upto;
    } else break;
  }
  return tax;
}

function surchargeFor(taxableIncome, tax, regime) {
  // Simplified surcharge — applies to very high earners only, capped at 25% under new regime.
  let rate = 0;
  if (taxableIncome > 20000000) rate = regime === "new" ? 0.25 : 0.25;
  else if (taxableIncome > 10000000) rate = 0.15;
  else if (taxableIncome > 5000000) rate = 0.1;
  return tax * rate; // marginal relief not modeled — flagged in UI for high incomes
}

function applyRebate87A(taxableIncome, tax, regime) {
  const r = regime === "new" ? ASSUMPTIONS.rebate87A.newRegime : ASSUMPTIONS.rebate87A.oldRegime;
  if (taxableIncome <= r.maxTaxableIncome) {
    return Math.max(0, tax - Math.min(tax, r.maxRebate));
  }
  return tax;
}

export function calculateTax(taxableIncome, regime) {
  const slabs = regime === "new" ? newRegimeSlabs : oldRegimeSlabs;
  let tax = taxFromSlabs(taxableIncome, slabs);
  tax = applyRebate87A(taxableIncome, tax, regime);
  const surcharge = surchargeFor(taxableIncome, tax, regime);
  const cess = (tax + surcharge) * ASSUMPTIONS.cessRate;
  return {
    baseTax: Math.round(tax),
    surcharge: Math.round(surcharge),
    cess: Math.round(cess),
    totalTax: Math.round(tax + surcharge + cess),
  };
}

/**
 * @param {object} inputs
 * @param {number} inputs.ctc - annual CTC in rupees
 * @param {number} inputs.basicPercent - basic as % of CTC (0-1), default 0.4
 * @param {"new"|"old"} inputs.regime
 * @param {number} inputs.professionalTaxMonthly
 * @param {boolean} inputs.pfOnFullBasic - if false, PF capped at statutory wage ceiling
 * @param {number} inputs.deductions80C - only used for old regime
 */
export function calculateInHand({
  ctc,
  basicPercent = 0.4,
  regime = "new",
  professionalTaxMonthly = ASSUMPTIONS.defaultProfessionalTaxMonthly,
  pfOnFullBasic = true,
  deductions80C = 0,
}) {
  const basicAnnual = ctc * basicPercent;
  const basicMonthly = basicAnnual / 12;

  const pfWageBase = pfOnFullBasic
    ? basicMonthly
    : Math.min(basicMonthly, ASSUMPTIONS.epfWageCeiling);
  const employeePFMonthly = pfWageBase * ASSUMPTIONS.epfEmployeeRate;
  const employerPFMonthly = pfWageBase * ASSUMPTIONS.epfEmployeeRate; // employer side mirrors for take-home purposes
  const employeePFAnnual = employeePFMonthly * 12;
  const employerPFAnnual = employerPFMonthly * 12;

  const professionalTaxAnnual = professionalTaxMonthly * 12;

  // Gross salary = CTC minus employer's PF contribution (employer PF is part of CTC, not paid to employee)
  const grossAnnual = ctc - employerPFAnnual;

  let taxableIncome = grossAnnual - ASSUMPTIONS.standardDeduction;
  if (regime === "old") {
    taxableIncome -= Math.min(deductions80C, 150000);
  }
  taxableIncome = Math.max(0, taxableIncome);

  const taxResult = calculateTax(taxableIncome, regime);

  const annualDeductions =
    employeePFAnnual + professionalTaxAnnual + taxResult.totalTax;
  const inHandAnnual = grossAnnual - annualDeductions;
  const inHandMonthly = inHandAnnual / 12;

  return {
    ctc,
    grossAnnual: Math.round(grossAnnual),
    grossMonthly: Math.round(grossAnnual / 12),
    basicAnnual: Math.round(basicAnnual),
    basicMonthly: Math.round(basicMonthly),
    employeePFAnnual: Math.round(employeePFAnnual),
    employeePFMonthly: Math.round(employeePFMonthly),
    employerPFAnnual: Math.round(employerPFAnnual),
    professionalTaxAnnual: Math.round(professionalTaxAnnual),
    professionalTaxMonthly: Math.round(professionalTaxMonthly),
    taxableIncome: Math.round(taxableIncome),
    tax: taxResult,
    inHandAnnual: Math.round(inHandAnnual),
    inHandMonthly: Math.round(inHandMonthly),
    regime,
  };
}
