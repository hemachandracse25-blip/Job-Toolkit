import { Routes, Route } from "react-router-dom";
import SalaryCalculator from "./pages/SalaryCalculator";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SalaryCalculator />} />
      {/* Next tools mount here, e.g.: */}
      {/* <Route path="/gratuity-calculator" element={<GratuityCalculator />} /> */}
    </Routes>
  );
}
