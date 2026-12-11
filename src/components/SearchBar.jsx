
function SearchBar({ search, setSearch, onSearch }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search movies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={onSearch}>Search</button>
    </div>
  );
}

export default SearchBar;
