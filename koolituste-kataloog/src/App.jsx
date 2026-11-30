import { useState } from "react";
import "./App.css";
import Footer from "./components/Footer/Footer.jsx";
import Header from "./components/Header/Header.jsx";
import Main from "./components/Main/Main.jsx";
import kursus from "./Teema.jsx";
import popKursus from "./PopularTeema.jsx";
import LemmikudProvider from "./context/LemmikudProvider.jsx";

function App() {
  const [selectedTeema, setSelectedTeema] = useState("Kõik");
  const [activeView, setActiveView] = useState("koolitused");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["Kõik", "Programmeerimine", "Andmeanalüüs", "Disain"];
  const filteredKursus = kursus.filter((course) => {
    const matchesCategory =
      selectedTeema === "Kõik" || course.teema === selectedTeema;
    const searchableText =
      `${course.teema} ${course.pealkiri} ${course.selgitus}`.toLocaleLowerCase();
    const matchesSearch = searchableText.includes(searchQuery.toLocaleLowerCase());

    return matchesCategory && matchesSearch;
  });

  function handleSearch(query) {
    setSearchQuery(query);
    setActiveView("koolitused");
  }

  return (
    <LemmikudProvider>
      <div className="app">
        <Header onNavigate={setActiveView} onSearch={handleSearch} />
        <Main
          activeView={activeView}
          categories={categories}
          selectedTeema={selectedTeema}
          onTeemaChange={setSelectedTeema}
          courses={filteredKursus}
          popularCourses={popKursus}
          searchQuery={searchQuery}
        />
        <Footer />
      </div>
    </LemmikudProvider>
  );
}

export default App;
