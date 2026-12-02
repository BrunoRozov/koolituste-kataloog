import { useContext } from "react";
import SearchContext from "./Searchcontext.jsx";

function useSearch() {
  const context = useContext(SearchContext);

  if (!context) {
    throw new Error("useSearch peab olema SearchProvideri sees.");
  }

  return context;
}

export default useSearch;
