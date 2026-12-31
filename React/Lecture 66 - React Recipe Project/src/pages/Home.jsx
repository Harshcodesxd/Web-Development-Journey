import React, { useEffect, useState } from 'react';
import RecipeCard from '../components/RecipeCard';
import axios from "axios";


function Home() {
   const [recipes, setRecipes] = useState([]);

    async function fetchRecipes(params) {
        try {
            const { data } = await axios.get("https://dummyjson.com/recipes");
            setRecipes(data.recipes)
        } catch (error) {
            
        }
    }

    useEffect(() => {
      fetchRecipes();
    }, [])

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
     
      <form className="flex gap-2 max-w-md mx-auto mb-8">
        <input
          type="text"
          placeholder="Search recipes..."
          className="flex-1 border border-border rounded px-3 py-2 bg-card text-text outline-none focus:border-accent"
        />
        <button type="button" className="bg-accent hover:bg-accent-hover text-white rounded px-4 py-2 font-medium">
          Search
        </button>
      </form>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>

      
      <div className="text-center mt-8">
        <button
          type="button"
          className="bg-accent hover:bg-accent-hover text-white rounded px-6 py-2 font-medium"
        >
          Load More
        </button>
      </div>

    </main>
  );
}

export default Home;
