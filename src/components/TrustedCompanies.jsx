import React from "react";
import { trustedCompanies } from "../data/dummyData";

export default function TrustedCompanies() {
  return (
    <section className="trusted">
      <h3>Trusted by companies of all sizes</h3>
      <div className="trusted-logos">
        {trustedCompanies.map((co) => (
          <img key={co.id} src={co.logo} alt={co.name} />
        ))}
      </div>
    </section>
  );
}
