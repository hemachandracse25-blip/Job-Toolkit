import { useMemo, useState } from "react";
import { calculateInHand, ASSUMPTIONS } from "../lib/salaryEngine";
import PayslipCard from "../components/PayslipCard";
import Field from "../components/Field";
import Explainer from "../components/Explainer";
import VisitCounter from "../components/VisitCounter";
import "./SalaryCalculator.css";

export default function SalaryCalculator() {
  const [ctc, setCtc] = useState(1200000);
  const [basicPercent, setBasicPercent] = useState(40);
  const [regime, setRegime] = useState("new");
  const [professionalTax, setProfessionalTax] = useState(
    ASSUMPTIONS.defaultProfessionalTaxMonthly
  );

  const result = useMemo(() => {
    if (!ctc || ctc <= 0) return null;
    return calculateInHand({
      ctc: Number(ctc),
      basicPercent: Number(basicPercent) / 100,
      regime,
      professionalTaxMonthly: Number(professionalTax),
    });
  }, [ctc, basicPercent, regime, professionalTax]);

  return (
    <div className="calc-page">
      <header className="calc-header">
        <span className="calc-header__eyebrow">First Job Toolkit</span>
        <h1 className="calc-header__title">
          What does your offer letter <em>actually</em> pay?
        </h1>
        <p className="calc-header__sub">
          Enter your CTC and see the real monthly number that lands in your account —
          new vs old tax regime, PF, and professional tax included. FY 2026-27 rates.
        </p>
        <VisitCounter />
      </header>

      <div className="calc-grid">
        <section className="calc-inputs" aria-label="Your salary details">
          <Field label="Annual CTC (₹)">
            <input
              className="text-input num"
              type="number"
              min="0"
              step="10000"
              value={ctc}
              onChange={(e) => setCtc(e.target.value)}
              inputMode="numeric"
            />
          </Field>

          <Field
            label={`Basic salary — ${basicPercent}% of CTC`}
            hint="Most offer letters set this between 35–50%. Check your breakup if unsure."
          >
            <input
              className="range-input"
              type="range"
              min="30"
              max="60"
              value={basicPercent}
              onChange={(e) => setBasicPercent(e.target.value)}
            />
          </Field>

          <Field label="Professional tax (₹/month)" hint="Varies by state — ₹200/month is typical, a few states charge ₹0.">
            <input
              className="text-input num"
              type="number"
              min="0"
              step="10"
              value={professionalTax}
              onChange={(e) => setProfessionalTax(e.target.value)}
              inputMode="numeric"
            />
          </Field>

          <Field label="Tax regime">
            <div className="toggle" role="radiogroup">
              <button
                type="button"
                role="radio"
                aria-checked={regime === "new"}
                className={`toggle__option ${regime === "new" ? "is-active" : ""}`}
                onClick={() => setRegime("new")}
              >
                New (default)
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={regime === "old"}
                className={`toggle__option ${regime === "old" ? "is-active" : ""}`}
                onClick={() => setRegime("old")}
              >
                Old
              </button>
            </div>
          </Field>
        </section>

        <section className="calc-output" aria-label="Your breakdown">
          <PayslipCard result={result} />
        </section>
      </div>

      <Explainer />

      <footer className="calc-footer">
        <p>
          Estimates based on FY 2025-26 / FY 2026-27 slabs (unchanged under Budget 2026).
          Assumes salaried employee, standard deduction of ₹75,000, and doesn't include
          HRA, LTA, or other exemption-specific adjustments yet. Not tax advice.
        </p>
      </footer>
    </div>
  );
}
