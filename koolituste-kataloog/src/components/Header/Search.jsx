import { useState } from "react";
import useSearch from "../../context/useSearch.js";

function Search({ onSearch }) {
  const [query, setQuery] = useState("");
  const { setSearchQuery } = useSearch();

  function handleSubmit(event) {
    event.preventDefault();
    setSearchQuery(query.trim());
    onSearch();
  }

  return (
    <form className="search" role="search" onSubmit={handleSubmit}>
      <input
        type="search"
        aria-label="Otsi koolitust"
        placeholder="Otsi koolitust..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <button type="submit">Otsi</button>
    </form>
  );
}

export default Search;
