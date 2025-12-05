import useFetch from "../hooks/useFetch";
import { Link } from "react-router-dom";

const Home = () => {
const { data, loading } = useFetch("https://www.themealdb.com/api/json/v1/1/categories.php");

if (loading) return <p>Loading cozy recipes...</p>;

return (
<div style={{ padding: "20px" }}>
<h2>Warm Cozy Recipes</h2>
<div style={{ display: "flex", flexWrap: "wrap" }}>
{data.categories.map(cat => (
<Link key={cat.idCategory} to={`/category/${cat.strCategory}`} style={{ margin: "10px", padding: "10px", border: "1px solid #D9A066", borderRadius: "10px" }}>
{cat.strCategory}
</Link>
))}
</div>
</div>
);
};

export default Home;