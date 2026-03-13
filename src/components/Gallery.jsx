import PhotoCard from "./PhotoCard";
import Spinner from "./Spinner";

function Gallery({ photos, loading, error, favourites, dispatch }) {

  if (loading) return <Spinner />;

  if (error)
    return (
      <p className="text-center text-red-500 text-lg">
        {error}
      </p>
    );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {photos.map((photo) => (
        <PhotoCard
          key={photo.id}
          photo={photo}
          favourites={favourites}
          dispatch={dispatch}
        />
      ))}
    </div>
  );
}

export default Gallery;