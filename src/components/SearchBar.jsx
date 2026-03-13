function SearchBar({ onSearch }) {
  return (
    <div className="flex justify-center mb-10">
      <input
        type="text"
        placeholder=" Search by author..."
        onChange={(e) => onSearch(e.target.value)}
        className="w-full max-w-lg px-5 py-3 rounded-xl border 
        shadow-sm focus:outline-none focus:ring-2 focus:ring-black
        transition"
      />
    </div>
  );
}

export default SearchBar;