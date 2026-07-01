import "./Explainer.css";

const TERMS = [
  {
    term: "CTC (Cost to Company)",
    body: "The full yearly cost of employing you — not what you receive. It includes your salary, the employer's PF contribution, insurance, and other benefits. Companies advertise this number because it's the biggest one, but it's never what lands in your bank account.",
  },
  {
    term: "Basic salary",
    body: "A fixed slice of your CTC, usually 35–50%. It matters because PF, gratuity, and some allowances are calculated as a percentage of basic — not of your full CTC. A higher basic means more PF deducted now, but more retirement savings later.",
  },
  {
    term: "Gross salary",
    body: "Your CTC minus the employer's PF contribution (since that money never reaches you — it's deposited straight into your PF account, employer's share). This is the number your income tax is actually calculated on.",
  },
  {
    term: "Employee PF",
    body: "12% of your basic salary, deducted every month and deposited into your EPF account. It's not lost — it's your retirement savings, and you can withdraw it later. It just isn't in this month's in-hand number.",
  },
  {
    term: "Professional tax",
    body: "A small state-level tax, usually around ₹200/month, deducted directly from your salary. A handful of states don't charge it at all.",
  },
  {
    term: "New vs old tax regime",
    body: "India currently runs two parallel tax systems. The new regime has lower rates but skips most deductions (like HRA or 80C investments). The old regime has higher rates but lets you reduce your taxable income through those deductions. Most salaried employees with few investments come out ahead on the new regime — but if you have a home loan, HRA, or heavy 80C investments, it's worth comparing both.",
  },
  {
    term: "Section 87A rebate",
    body: "A full tax rebate for anyone with taxable income up to ₹12 lakh under the new regime — meaning your calculated tax gets wiped to zero, not just reduced. This is why salaries up to roughly ₹12.75 lakh CTC often mean zero income tax.",
  },
];

export default function Explainer() {
  return (
    <section className="explainer" aria-label="How this works">
      <h2 className="explainer__title">What each term actually means</h2>
      <p className="explainer__intro">
        An offer letter throws a lot of unfamiliar words at you at once. Here's what each
        one means and why it changes your final number — so you're not just trusting a
        calculator, you understand your own payslip.
      </p>
      <dl className="explainer__list">
        {TERMS.map((t) => (
          <div className="explainer__item" key={t.term}>
            <dt className="explainer__term">{t.term}</dt>
            <dd className="explainer__body">{t.body}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
