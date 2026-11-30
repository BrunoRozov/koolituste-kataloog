import { useEffect, useState } from "react";
import LemmikudContext from "./LemmikudContext.js";

function LemmikudProvider({ children }) {
  const [lemmikud, setLemmikud] = useState(() => {
    const storedLemmikud = localStorage.getItem("lemmikud");
    return storedLemmikud ? JSON.parse(storedLemmikud) : [];
  });

  useEffect(() => {
    localStorage.setItem("lemmikud", JSON.stringify(lemmikud));
  }, [lemmikud]);

  return (
    <LemmikudContext.Provider value={{ lemmikud, setLemmikud }}>
      {children}
    </LemmikudContext.Provider>
  );
}

export default LemmikudProvider;
