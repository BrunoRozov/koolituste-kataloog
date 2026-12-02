import useLemmikud from "../../context/useLemmikud.js";

function Lemmik() {
  const { lemmikud } = useLemmikud();

  return (
    <div>
      <h2>Minu lemmikud ❤️</h2>

      {lemmikud.length === 0 ? (
        <p>Sa pole veel ühtegi kursust lemmikuks lisanud.</p>
      ) : (
        lemmikud.map((kursus, index) => (
          <div key={index} className="kursus-card">
            <h3>{kursus.pealkiri}</h3>
            <p>{kursus.teema}</p>
            <p>{kursus.selgitus}</p>
            <p>Maht: {kursus.maht}</p>
            <p>Õpilasi: {kursus.opilasi}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Lemmik;