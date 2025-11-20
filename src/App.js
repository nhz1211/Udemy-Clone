import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CategorySection from "./components/CategorySection";
import AISection from "./components/AISection";
import TrustedCompanies from "./components/TrustedCompanies";
import "./styles/main.css";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <CategorySection />
      <AISection />
      <TrustedCompanies />
    </div>
  );
}

export default App;
