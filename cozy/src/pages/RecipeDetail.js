import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { useFavorites } from "../context/FavoritesContext";

const RecipeDetail = () => {
const { id } = useParams();
const { data, loading } = useFetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
const { addFavorite, removeFavorite, isFavorite } = useFavorites();

if (loading) return <p>Loading recipe...</p>;
if (!data) return <p>Recipe not found</p>;

const recipe = data.meals[0];

return (
<div style={{ padding: "20px" }}>
<h2>{recipe.strMeal}</h2>
<img src={recipe.strMealThumb} alt={recipe.strMeal} style={{ width: "300px" }} />
<button onClick={() => isFavorite(recipe.idMeal) ? removeFavorite(recipe.idMeal) : addFavorite(recipe.idMeal)} style={{ display: "block", margin: "10px 0" }}>
{isFavorite(recipe.idMeal) ? "Remove ❤️" : "Save ❤️"}
</button>
<h3>Ingredients:</h3>
<ul>
{Array.from({ length: 20 }, (_, i) => i + 1).map(n => {
const ing = recipe[`strIngredient${n}`];
const measure = recipe[`strMeasure${n}`];
return ing ? <li key={n}>{ing} - {measure}</li> : null;
})}
</ul>
<h3>Instructions:</h3>
<p>{recipe.strInstructions}</p>
</div>
);
};

export default RecipeDetail;