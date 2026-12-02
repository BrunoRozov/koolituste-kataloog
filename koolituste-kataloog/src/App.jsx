import { useState } from "react";
import "./App.css";
import Footer from "./components/Footer/Footer.jsx";
import Header from "./components/Header/Header.jsx";
import Main from "./components/Main/Main.jsx";
import kursus from "./Teema.jsx";
import popKursus from "./PopularTeema.jsx";
import LemmikudProvider from "./context/LemmikudProvider.jsx";
import SearchProvider from "./context/SearchProvider.jsx";
import useSearch from "./context/useSearch.js";

function AppContent() {
  const [selectedTeema, setSelectedTeema] = useState("Kõik");
  const [activeView, setActiveView] = useState("koolitused");
  const { searchQuery } = useSearch();

  const filteredKursus = kursus.filter((course) => {
    const matchesCategory =
      selectedTeema === "Kõik" || course.teema === selectedTeema;
    const searchableText =
      `${course.teema} ${course.pealkiri} ${course.selgitus}`.toLocaleLowerCase();
    const matchesSearch = searchableText.includes(searchQuery.toLocaleLowerCase());

    return matchesCategory && matchesSearch;
  });

  function handleSearch() {
    setActiveView("koolitused");
  }

  return (
    <div className="app">
      <Header onNavigate={setActiveView} onSearch={handleSearch} />
      <Main
        activeView={activeView}
        selectedTeema={selectedTeema}
        onTeemaChange={setSelectedTeema}
        courses={filteredKursus}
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
