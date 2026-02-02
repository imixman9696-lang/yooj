import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Capture from "./pages/Capture";

export default function App() {
  return (
    <div style={{ maxWidth: 520, margin: "0 auto", padding: 16, fontFamily: "system-ui" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <Link to="/" style={{ textDecoration: "none", fontWeight: 700, color: "#111" }}>
          Nail 3D MVP
        </Link>
        <nav style={{ display: "flex", gap: 10 }}>
          <Link to="/" style={{ color: "#111" }}>Home</Link>
          <Link to="/capture" style={{ color: "#111" }}>Capture</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/capture" element={<Capture />} />
      </Routes>

      <footer style={{ marginTop: 24, fontSize: 12, color: "#666" }}>
        flow: capture → bg remove → nail mask → 3D
      </footer>
    </div>
  );
}
