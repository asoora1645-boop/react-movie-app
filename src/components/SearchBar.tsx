type Props = {
  search: string;
  setSearch: (value: string) => void;
  onSearch: () => void;
};

function SearchBar({ search, setSearch, onSearch }: Props) {
  return (
    <div className="search-container">

      <input
        type="text"
        placeholder="Search movies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSearch()}
      />

      <button onClick={onSearch}>
        Search
      </button>

    </div>
  );
}

export default SearchBar;