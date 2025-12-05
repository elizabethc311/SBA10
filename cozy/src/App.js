import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { FavoritesProvider } from "./context/FavoritesContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Category from "./pages/Category";
import RecipeDetail from "./pages/RecipeDetail";
import Favorites from "./pages/Favorites";

function App() {
return (
<FavoritesProvider>
<Router>
<Navbar />
<Routes>
<Route path="/" element={<Home />} />
<Route path="/category/:name" element={<Category />} />
<Route path="/recipe/:id" element={<RecipeDetail />} />
<Route path="/favorites" element={<Favorites />} />
</Routes>
</Router>
</FavoritesProvider>
);
}

export default App;


