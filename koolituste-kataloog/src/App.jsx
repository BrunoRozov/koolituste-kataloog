import { useState } from "react";
import "./App.css";
import Footer from "./components/Footer/Footer.jsx";
import Header from "./components/Header/Header.jsx";
import Main from "./components/Main/Main.jsx";
import kursus from "./Teema.jsx";
import popKursus from "./PopularTeema.jsx";

function App() {
  const [selectedTeema, setSelectedTeema] = useState("Kõik");
  const [activeView, setActiveView] = useState("koolitused");

  const categories = ["Kõik", "Programmeerimine", "Andmeanalüüs", "Disain"];
  const filteredKursus =
    selectedTeema === "Kõik"
      ? kursus
      : kursus.filter((course) => course.teema === selectedTeema);

  return (
    <div className="app">
      <Header onNavigate={setActiveView} />
      <Main
        activeView={activeView}
        categories={categories}
        selectedTeema={selectedTeema}
        onTeemaChange={setSelectedTeema}
        courses={filteredKursus}
        popularCourses={popKursus}
      />
      <Footer />
    </div>
  );
}

export default App;
