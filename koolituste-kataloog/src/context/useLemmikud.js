import { useContext } from "react";
import LemmikudContext from "./LemmikudContext.js";

function useLemmikud() {
  const context = useContext(LemmikudContext);

  if (!context) {
    throw new Error("useLemmikud peab olema LemmikudProvideri sees.");
  }

  return context;
}

export default useLemmikud;
