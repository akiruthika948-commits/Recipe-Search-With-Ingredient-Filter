import React from "react";

function SearchBar({ ingredient, setIngredient, searchRecipes }) {
  return (
    <div>
      <input
        type="text"
        placeholder="Enter Ingredient"
        value={ingredient}
        onChange={(e) => setIngredient(e.target.value)}
      />

      <button onClick={searchRecipes}>
        Search
      </button>
    </div>
  );
}

export default SearchBar;