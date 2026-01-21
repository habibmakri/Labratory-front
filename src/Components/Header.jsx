import { useState } from "react";
import { BurgerButton } from "./Burgerbutton";

export function Header({toggleSidebar, isSidebarOpen}) {
  return (
    <header
      className="Header"
      style={{ textAligne: "center", width: "100%" ,'paddingTop':'10px','paddingBottom':'15px','placeContent':'space-evenly'}}
    >
      {/* <button className="toggle-btn" onClick={toggleSidebar}>
        Open
      </button> */}
      <BurgerButton toggleSidebar={toggleSidebar} isOpen={isSidebarOpen}/>
      <h2>
        Reasearch Laboratory Project by Kebir Ishak and Makri Mohammed el habib
      </h2>
    </header>
  );
}
