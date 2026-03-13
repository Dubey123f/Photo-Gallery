import { FaHeart } from "react-icons/fa";

function PhotoCard({ photo, favourites, dispatch }) {

  const isFav = favourites.find((item) => item.id === photo.id);

  const toggleFavourite = () => {
    dispatch({
      type: "TOGGLE_FAVOURITE",
      payload: photo
    });
  };

  return (
    <div
      className="bg-white rounded-2xl shadow-md overflow-hidden
      hover:shadow-xl transition duration-300 group"
    >

      <div className="overflow-hidden">

        <img
          src={photo.download_url}
          alt={photo.author}
          className="w-full h-56 object-cover
          group-hover:scale-110 transition duration-500"
        />

      </div>

      <div className="p-4 flex justify-between items-center">

        <p className="font-semibold text-gray-700">
          {photo.author}
        </p>

        <button
          onClick={toggleFavourite}
          className="transition"
        >

          <FaHeart
            className={`text-xl transition ${
              isFav
                ? "text-red-500 scale-125"
                : "text-gray-400 hover:text-red-400"
            }`}
          />

        </button>

      </div>

    </div>
  );
}

export default PhotoCard;