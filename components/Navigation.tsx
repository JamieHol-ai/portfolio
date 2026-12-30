"use client";

import { useState } from "react";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";

export default function Navigation() {
  const [open, setOpen] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          document.getElementById("menu")?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div
        className="frame bar"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        <a className="brand" href="/#home" aria-label="Jamie Holroyde home">
          JH<span>.</span>
        </a>
        <button
          id="menu"
          aria-controls="navigation"
          aria-expanded={open}
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
        <nav id="navigation" className={open ? "expanded" : ""}>
          {["Projects", "Experience", "About"].map((label) => (
            <a key={label} href={"/#" + label.toLowerCase()}>
              {label}
            </a>
          ))}
          <a className="contact" href="/#contact">
            Contact <FiArrowUpRight />
          </a>
        </nav>
      </div>
    </header>
  );
}
