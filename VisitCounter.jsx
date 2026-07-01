import { useEffect, useState } from "react";
import "./VisitCounter.css";

// Free, keyless counter API — increments once per page load and returns the running total.
// Namespace is scoped to this project so it won't collide with anyone else's counter.
const COUNTER_URL =
  "https://api.counterapi.dev/v1/first-job-toolkit/salary-calculator-views";

export default function VisitCounter() {
  const [count, setCount] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(COUNTER_URL)
      .then((res) => {
        if (!res.ok) throw new Error("counter unavailable");
        return res.json();
      })
      .then((data) => {
        if (!cancelled && typeof data.count === "number") setCount(data.count);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Silently hide if the counter service is down or hasn't responded yet —
  // never block or clutter the page for a non-essential stat.
  if (failed || count === null) return null;

  return (
    <p className="visit-counter">
      <span className="visit-counter__dot" aria-hidden="true" />
      {count.toLocaleString("en-IN")} salaries checked so far
    </p>
  );
}
