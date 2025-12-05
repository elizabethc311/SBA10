import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { useFavorites } from "../context/FavoritesContext";
import RecipeCard from "../components/RecipeCard";

const Category = () => {
const { name } = useParams();
const { data, loading } = useFetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${name}`);
const { favorites, addFavorite, removeFavorite, isFavorite } = useFavorites();

if (loading) return <p>Loading recipes...</p>;

return (
<div style={{ padding: "20px", display: "flex", flexWrap: "wrap" }}>
{data.meals.map(recipe => (
<RecipeCard key={recipe.idMeal} recipe={recipe} isFavorite={isFavorite} addFavorite={addFavorite} removeFavorite={removeFavorite} />
))}
</div>
);
};

export default Category;
