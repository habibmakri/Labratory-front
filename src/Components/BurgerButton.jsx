import React from "react";
import "../App.css";

export function BurgerButton({ toggleSidebar, isOpen }) {
  return (
    <button
      className={`burger-button ${isOpen ? "open" : ""}`}
      onClick={() => {
  toggleSidebar(!isOpen);
}}
    >
      <span></span>
      <span></span>
      <span></span>
    </button>
  );
}
