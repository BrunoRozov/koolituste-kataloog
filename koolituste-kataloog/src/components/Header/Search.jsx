import { useState } from "react";

function Search({ onSearch }) {
  const [query, setQuery] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    onSearch(query.trim());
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
