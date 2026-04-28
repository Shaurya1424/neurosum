import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import HomePage from "./components/HomePage";
import ResearchPage from "./components/ResearchPage";
import "./index.css";

export default function App() {
  return (
    <Router>
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: "#111827", color: "#f0f6ff", border: "1px solid rgba(96,165,250,0.2)" },
        }}
      />
      <div className="min-h-screen bg-animated">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/research" element={<ResearchPage />} />
        </Routes>
      </div>
    </Router>
  );
}
