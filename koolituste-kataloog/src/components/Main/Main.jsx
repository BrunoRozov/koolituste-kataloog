import { useState } from "react";
import Contact from "../Contact/Contact.jsx";
import Lemmikud from "../Lemmikud/Lemmikud.jsx";
import SalvestaLemmik from "../Lemmikud/Salvesta_lemmik.jsx";
import kursus from "../../Teema.jsx";
import useSearch from "../../context/useSearch.js";
import "./Main.css";

const categories = ["Kõik", "Programmeerimine", "Andmeanalüüs", "Disain"];

function Main({
  activeView,
  popularCourses,
}) {
  const [selectedTeema, setSelectedTeema] = useState("Kõik");
  const { searchQuery } = useSearch();
  const filteredKursus = kursus.filter((course) => {
    const matchesCategory =
      selectedTeema === "Kõik" || course.teema === selectedTeema;
    const searchableText =
      `${course.teema} ${course.pealkiri} ${course.selgitus}`.toLocaleLowerCase();
    const matchesSearch = searchableText.includes(
      searchQuery.toLocaleLowerCase(),
    );

    return matchesCategory && matchesSearch;
  });

  return (
    <main
      className="main"
      id={
        activeView === "kontakt"
          ? "kontakt"
          : activeView === "lemmikud"
            ? "lemmikud"
            : "koolitused"
      }
    >
      {activeView === "kontakt" ? (
        <Contact />
      ) : activeView === "lemmikud" ? (
        <Lemmikud />
      ) : (
        <>
          <section className="intro" id="avaleht">
            <h1>Koolitused</h1>
            <p>Leia endale sobiv koolitus ja arenda oma teadmisi.</p>
          </section>

          <div className="filters">
            {categories.map((teema) => (
              <button
                key={teema}
                className={selectedTeema === teema ? "active" : ""}
                onClick={() => setSelectedTeema(teema)}
              >
                {teema}
              </button>
            ))}
          </div>

          {selectedTeema === "Kõik" && !searchQuery && (
            <>
              <section className="popular">
                <h2>Populaarsed kursused</h2>

                <div className="course-grid">
                  {popularCourses.map((course, index) => (
                    <article className="course-card" key={course.pealkiri}>
                      <span className="teema">
                        Populaarne #{index + 1}
                      </span>
                      <h3>{course.pealkiri}</h3>
                      <p>{course.selgitus}</p>
                      <span className="maht">Aeg: {course.maht}</span>
                      <p>{course.opilasi} õppijat</p>
                      <SalvestaLemmik kursus={course} />
                    </article>
                  ))}
                </div>
              </section>

              <hr className="course-section-divider" />
            </>
          )}

          <section className="course-grid">
            {filteredKursus.map((course) => (
              <article className="course-card" key={course.pealkiri}>
                <span className="teema">{course.teema}</span>
                <h3>{course.pealkiri}</h3>
                <p>{course.selgitus}</p>
                <span className="maht">Aeg: {course.maht}</span>
                <SalvestaLemmik kursus={course} />
              </article>
            ))}
          </section>
          {filteredKursus.length === 0 && (
            <p className="no-courses" role="status">
              Ühtegi sobivat koolitust ei leitud.
            </p>
          )}
        </>
      )}
    </main>
  );
}

export default Main;
