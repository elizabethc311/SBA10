import { Link } from "react-router-dom";

const Navbar = () => (
<nav style={{ background: "#F5D6B2", padding: "10px" }}>
<h1>🍎 Cozy Recipes</h1>
<Link to="/" style={{ marginRight: "10px" }}>Home</Link>
<Link to="/favorites">Favorites</Link>
</nav>
);

export default Navbar;