import { useFavorites } from "../context/FavoritesContext";
import { useEffect, useState } from "react";
import RecipeCard from "../components/RecipeCard";

const Favorites = () => {
const { favorites, addFavorite, removeFavorite, isFavorite } = useFavorites();
const [recipes, setRecipes] = useState([]);

useEffect(() => {
Promise.all(favorites.map(id =>
fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`).then(res => res.json())
)).then(results => setRecipes(results.map(r => r.meals[0])));
}, [favorites]);

if (favorites.length === 0) return <p>No favorites yet. Save some cozy recipes!</p>;

return (
<div style={{ display: "flex", flexWrap: "wrap", padding: "20px" }}>
{recipes.map(recipe => (
<RecipeCard key={recipe.idMeal} recipe={recipe} isFavorite={isFavorite} addFavorite={addFavorite} removeFavorite={removeFavorite} />
))}
</div>
);
};

export default Favorites;
