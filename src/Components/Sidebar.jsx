import { useState } from "react";

export function Sidebar({isOpen,setPage}) {

  return (
    <div className={isOpen ? "sidebar open" : "sidebar closed"}>
      <div className="menu">
        <button className="menu-btn" onClick={() => setPage("chercheur")}>Chercheur</button>
        <button className="menu-btn" onClick={() => setPage("laboratoire")}>Laboratoire</button>
        <button className="menu-btn" onClick={() => setPage("experience")}>Experiences</button>
        <button className="menu-btn" onClick={() => setPage("about")}>About</button>
      </div>
    </div>
  );
}
