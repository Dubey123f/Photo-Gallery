import { useState, useCallback, useMemo, useReducer, useEffect } from "react";
import Gallery from "./components/Gallery";
import SearchBar from "./components/SearchBar";
import useFetchPhotos from "./hooks/useFetchPhotos";
import favouritesReducer from "./reducer/favouritesReducer";

function App() {
  const { photos, loading, error } = useFetchPhotos();

  const [search, setSearch] = useState("");

  const [favourites, dispatch] = useReducer(
    favouritesReducer,
    [],
    () => {
      const saved = localStorage.getItem("favourites");
      return saved ? JSON.parse(saved) : [];
    }
  );

  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  const handleSearch = useCallback((value) => {
    setSearch(value);
  }, []);

  const filteredPhotos = useMemo(() => {
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(search.toLowerCase())
    );
  }, [photos, search]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200">

      <div className="max-w-7xl mx-auto px-6 py-10">

        <h1 className="text-4xl font-bold text-center mb-2">
          Premium Photo Gallery
        </h1>

        <p className="text-center text-gray-600 mb-8">
          Discover beautiful photos from Picsum API
        </p>

        <SearchBar onSearch={handleSearch} />

        <Gallery
          photos={filteredPhotos}
          loading={loading}
          error={error}
          favourites={favourites}
          dispatch={dispatch}
        />

      </div>
    </div>
  );
}

export default App;