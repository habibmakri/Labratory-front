import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import "./normalize.css";
import { Chercheur } from "./Components/Chercheur";
import { Sidebar } from "./Components/Sidebar";
import { Header } from "./Components/Header";
import { Laboratoire } from "./Components/Laboratoire";

function App() {
  const [isOpen, setIsOpen] = useState(true);
  const [Page,setPage] = useState("main");
  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      <div
        style={{ display: "flex", flexDirection: "column", height: "100vh" }}
      >
        <Header toggleSidebar={setIsOpen} isSidebarOpen={isOpen} />
        <div style={{ display: "flex", flex: 1 }}>
          <Sidebar isOpen={isOpen} setPage={setPage}/>
          <div  style={{ width: "100%"}}>
            {Page == "main" && <h2>Main</h2>}
            {Page == "chercheur" && <Chercheur/>}
            {Page == "laboratoire" && <Laboratoire/>}
            {Page == "experience" && <h2>experience</h2>}
            {Page == "about" && <h2>About</h2>}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
