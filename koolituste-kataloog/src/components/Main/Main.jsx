import Contact from "../Contact/Contact.jsx";
import Lemmikud from "../Lemmikud/Lemmikud.jsx";
import SalvestaLemmik from "../Lemmikud/Salvesta_lemmik.jsx";
import "./Main.css";

function Main({
  activeView,
  categories,
  selectedTeema,
  onTeemaChange,
  courses,
  popularCourses,
  searchQuery,
  lemmikud,
  setLemmikud,
}) {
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
        <Lemmikud lemmikud={lemmikud} setLemmikud={setLemmikud} />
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
                onClick={() => onTeemaChange(teema)}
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
                      <SalvestaLemmik
                        kursus={course}
                        lemmikud={lemmikud}
                        setLemmikud={setLemmikud}
                      />
                    </article>
                  ))}
                </div>
              </section>

              <hr className="course-section-divider" />
            </>
          )}

          <section className="course-grid">
            {courses.map((course) => (
              <article className="course-card" key={course.pealkiri}>
                <span className="teema">{course.teema}</span>
                <h3>{course.pealkiri}</h3>
                <p>{course.selgitus}</p>
                <span className="maht">Aeg: {course.maht}</span>
                <SalvestaLemmik
                  kursus={course}
                  lemmikud={lemmikud}
                  setLemmikud={setLemmikud}
                />
              </article>
            ))}
          </section>
          {courses.length === 0 && (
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
