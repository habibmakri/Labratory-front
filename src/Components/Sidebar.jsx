import { useState } from "react";

export function Sidebar({isOpen}) {

  return (
    <div className={isOpen ? "sidebar open" : "sidebar closed"}>
      <div className="menu">
        <button className="menu-btn">Chercheur</button>
        <button className="menu-btn">Laboratoire</button>
        <button className="menu-btn">Experiences</button>
        <button className="menu-btn">About</button>
      </div>
    </div>
  );
}
