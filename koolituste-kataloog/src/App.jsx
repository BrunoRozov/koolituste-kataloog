import { useState } from "react";
import "./App.css";
import Footer from "./components/Footer/Footer.jsx";
import Header from "./components/Header/Header.jsx";
import Main from "./components/Main/Main.jsx";
import popKursus from "./PopularTeema.jsx";
import LemmikudProvider from "./context/LemmikudProvider.jsx";
import SearchProvider from "./context/SearchProvider.jsx";

function AppContent() {
  const [activeView, setActiveView] = useState("koolitused");

  function handleSearch() {
    setActiveView("koolitused");
  }

  return (
    <div className="app">
      <Header onNavigate={setActiveView} onSearch={handleSearch} />
      <Main
        activeView={activeView}
        popularCourses={popKursus}
      />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <LemmikudProvider>
      <SearchProvider>
        <AppContent />
      </SearchProvider>
    </LemmikudProvider>
  );
}

export default App;
