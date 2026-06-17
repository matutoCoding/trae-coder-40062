import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import Dashboard from "@/pages/Dashboard";
import Orders from "@/pages/Orders";
import Review from "@/pages/Review";
import Drilling from "@/pages/Drilling";
import Plating from "@/pages/Plating";
import SolderMask from "@/pages/SolderMask";
import Surface from "@/pages/Surface";
import Testing from "@/pages/Testing";
import FinalInspection from "@/pages/FinalInspection";
import Settings from "@/pages/Settings";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/review" element={<Review />} />
          <Route path="/drilling" element={<Drilling />} />
          <Route path="/plating" element={<Plating />} />
          <Route path="/solder-mask" element={<SolderMask />} />
          <Route path="/surface" element={<Surface />} />
          <Route path="/testing" element={<Testing />} />
          <Route path="/final-inspection" element={<FinalInspection />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}
