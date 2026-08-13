import React from "react";
import "./Footer.scss";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="dev-footer">
      <div className="container footer-inner">
        <p className="mono">
          © {year} — تم البناء بـ React + Sass + Bootstrap
        </p>
        <div className="footer-links mono">
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="#hero">للأعلى ↑</a>
        </div>
      </div>
    </footer>
  );
}
