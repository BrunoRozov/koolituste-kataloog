import "./Lemmikud.css";
import SalvestaLemmik from "./Salvesta_lemmik.jsx";

function Lemmikud({ lemmikud, setLemmikud }) {
  return (
    <section className="lemmikud">
      <h2>Lemmikud</h2>
      {lemmikud.length === 0 ? (
        <p>Sinu lemmikud kursused</p>
      ) : (
        <div className="course-grid">
          {lemmikud.map((kursus) => (
            <article className="course-card" key={kursus.pealkiri}>
              <span className="teema">{kursus.teema}</span>
              <h3>{kursus.pealkiri}</h3>
              <p>{kursus.selgitus}</p>
              <span className="maht">Aeg: {kursus.maht}</span>
              <SalvestaLemmik
                kursus={kursus}
                lemmikud={lemmikud}
                setLemmikud={setLemmikud}
              />
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Lemmikud;
