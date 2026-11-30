import "./Lemmikud.css";
import SalvestaLemmik from "./Salvesta_lemmik.jsx";
import useLemmikud from "../../context/useLemmikud.js";

function Lemmikud() {
  const { lemmikud } = useLemmikud();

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
              <SalvestaLemmik kursus={kursus} />
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Lemmikud;
