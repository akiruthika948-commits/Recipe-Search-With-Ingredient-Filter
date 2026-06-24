import React, { useState } from "react";
import "./App.css";
import SearchBar from "./Components/SearchBar";
import RecipeList from "./Components/RecipeList";
import NoResults from "./Components/NoResults";

function App() {
  const [ingredient, setIngredient] = useState("");
  const [recipes, setRecipes] = useState([]);

  const searchRecipes = async () => {
    if (!ingredient) return;

    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
    );

    const data = await response.json();
    setRecipes(data.meals || []);
  };

  return (
    <div className="container">
      <h1>Recipe Search with Ingredient Filter</h1>

      <input
        type="text"
        placeholder="Enter Ingredient"
        value={ingredient}
        onChange={(e) => setIngredient(e.target.value)}
      />

      <button onClick={searchRecipes}>Search</button>

      {recipes.length === 0 ? (
        <NoResults />
      ) : (
        <div className="recipe-list">
          {recipes.map((recipe) => (
            <div className="card" key={recipe.idMeal}>
              <img src={recipe.strMealThumb} alt={recipe.strMeal} />
              <h3>{recipe.strMeal}</h3>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;