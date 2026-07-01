import "./PayslipCard.css";

function formatINR(n) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
}

function Line({ label, value, tone, indent }) {
  return (
    <div className={`payslip-line ${indent ? "payslip-line--indent" : ""}`}>
      <span className="payslip-line__label">{label}</span>
      <span className={`payslip-line__value num tone--${tone || "default"}`}>
        {tone === "negative" && value > 0 ? "−" : ""}₹{formatINR(Math.abs(value))}
      </span>
    </div>
  );
}

export default function PayslipCard({ result }) {
  if (!result) return null;
  const { grossMonthly, employeePFMonthly, professionalTaxMonthly, tax, inHandMonthly, regime, taxableIncome } = result;
  const monthlyTax = Math.round(tax.totalTax / 12);

  return (
    <div className="payslip">
      <div className="payslip__header">
        <span className="payslip__eyebrow">Monthly breakdown</span>
        <span className="payslip__regime">{regime === "new" ? "New regime" : "Old regime"}</span>
      </div>

      <div className="payslip__body">
        <Line label="Gross salary" value={grossMonthly} tone="default" />
        <div className="payslip__divider" />
        <Line label="Provident fund (employee)" value={employeePFMonthly} tone="negative" indent />
        <Line label="Professional tax" value={professionalTaxMonthly} tone="negative" indent />
        <Line label="Income tax (TDS)" value={monthlyTax} tone="negative" indent />
        <div className="payslip__divider payslip__divider--dashed" />
        <Line label="In-hand salary" value={inHandMonthly} tone="positive" />
      </div>

      {taxableIncome <= 1200000 && regime === "new" && (
        <p className="payslip__note">
          Taxable income is under ₹12L, so the Section 87A rebate brings tax to zero this year.
        </p>
      )}

      <div className="payslip__perforation" aria-hidden="true">
        {Array.from({ length: 28 }).map((_, i) => (
          <span key={i} />
        ))}
      </div>
    </div>
  );
}
