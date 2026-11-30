import useLemmikud from "../../context/useLemmikud.js";

function SalvestaLemmik({ kursus }) {
  const { lemmikud, setLemmikud } = useLemmikud();
  const onLemmik = lemmikud.some(
    (lemmik) => lemmik.pealkiri === kursus.pealkiri,
  );

  function toggleLemmik() {
    if (onLemmik) {
      setLemmikud(
        lemmikud.filter((lemmik) => lemmik.pealkiri !== kursus.pealkiri),
      );
    } else {
      setLemmikud([...lemmikud, kursus]);
    }
  }

  return (
    <button
      type="button"
      className="favorite-button"
      aria-label={
        onLemmik
          ? `${kursus.pealkiri} eemalda lemmikutest`
          : `${kursus.pealkiri} lisa lemmikuks`
      }
      aria-pressed={onLemmik}
      onClick={toggleLemmik}
    >
      {onLemmik ? "❤️" : "🤍"}
    </button>
  );
}

export default SalvestaLemmik;