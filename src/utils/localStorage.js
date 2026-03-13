export const getFavourites = () => {
  const data = localStorage.getItem("favourites");

  if (!data) return [];

  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
};

export const saveFavourites = (favourites) => {
  localStorage.setItem("favourites", JSON.stringify(favourites));
};