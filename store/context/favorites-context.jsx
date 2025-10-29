import { createContext, useState } from "react";

const FavoritesContext = createContext({ ids: [], addFavorite: (id) => {}, removeFavorite: (id) => {} });

function FavoritesContextProvider({ children }) {
    const [favoriteMealIds, setFavoriteMealIds] = useState([]);

    const addFavorite = (id) => setFavoriteMealIds((prevFavoriteMealIds) => [...prevFavoriteMealIds, id]);

    const removeFavorite = (id) =>
        setFavoriteMealIds((prevFavoriteMealIds) => prevFavoriteMealIds.filter((mealId) => mealId !== id));

    const contextValue = { ids: favoriteMealIds, addFavorite, removeFavorite };

    return <FavoritesContext value={contextValue}>{children}</FavoritesContext>;
}

export { FavoritesContext };

export default FavoritesContextProvider;
