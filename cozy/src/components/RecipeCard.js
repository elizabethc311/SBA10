import { Link } from "react-router-dom";

const RecipeCard = ({ recipe, isFavorite, addFavorite, removeFavorite }) => (
<div style={{ border: "1px solid #D9A066", padding: "10px", margin: "10px", borderRadius: "10px", width: "180px" }}>
<img src={recipe.strMealThumb} alt={recipe.strMeal} style={{ width: "100%" }} />
<h3>{recipe.strMeal}</h3>
<Link to={`/recipe/${recipe.idMeal}`}>See Recipe</Link>
<button onClick={() => isFavorite(recipe.idMeal) ? removeFavorite(recipe.idMeal) : addFavorite(recipe.idMeal)} style={{ marginTop: "5px" }}>
{isFavorite(recipe.idMeal) ? "Remove ❤️" : "Save ❤️"}
</button>
</div>
);

export default RecipeCard;
