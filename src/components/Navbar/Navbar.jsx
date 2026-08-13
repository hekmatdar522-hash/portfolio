import React, { useState } from "react";
import "./Navbar.scss";

const links = [
  { id: "about", label: "// عني" },
  { id: "skills", label: "// المهارات" },
  { id: "projects", label: "// المشاريع" },
  { id: "contact", label: "// تواصل" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const handleLinkClick = () => setOpen(false);

  return (
    <nav className="dev-navbar navbar navbar-expand-md">
      <div className="container d-flex align-items-center justify-content-between">
        <a href="#hero" className="brand mono">
          <span className="brand-bracket">{"<"}</span>
          Dev.Portfolio
          <span className="brand-bracket">{" />"}</span>
        </a>

        <button
          className="toggle-btn"
          aria-label="فتح القائمة"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <ul className={`nav-links mono ${open ? "is-open" : ""}`}>
          {links.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} onClick={handleLinkClick}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
