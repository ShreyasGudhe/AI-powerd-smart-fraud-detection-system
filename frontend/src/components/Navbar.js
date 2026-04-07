import React from "react";

function Navbar() {
  return (
    <header className="navbar glass">
      <div className="brand-wrap">
        <div className="brand-mark">CC</div>
        <div>
          <div className="brand">CardFraud Guard</div>
          <div className="brand-subtitle">Credit card fraud detection system</div>
        </div>
      </div>
      <div className="badge">Live ML scoring</div>
    </header>
  );
}

export default Navbar;
