import kursus from "./Teema.jsx";

const popKursus = [...kursus]
  .sort((a, b) => b.opilasi - a.opilasi)
  .slice(0, 3);

export default popKursus;