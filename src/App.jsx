import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import "./normalize.css";
import { ChercheurForm } from "./Components/ChercheurForm";
import { Sidebar } from "./Components/Sidebar";
import { Header } from "./Components/Header";

function App() {
  const [isOpen, setIsOpen] = useState(true);

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      <div
        style={{ display: "flex", flexDirection: "column", height: "100vh" }}
      >
        <Header toggleSidebar={toggleSidebar} isSidebarOpen={isOpen}/>
        <div style={{ display: "flex", flex: 1 }}>
          <Sidebar isOpen={isOpen}/>
          <ChercheurForm />
        </div>
      </div>
    </>
  );
}

export default App;
