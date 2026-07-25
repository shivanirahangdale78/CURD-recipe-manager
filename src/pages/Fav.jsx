import RecipeCard from "../components/RecipeCard";

const Fav = () => {
  const favorite = JSON.parse(localStorage.getItem("fav") || "[]");

  return (
    <div className="flex flex-wrap gap-6 justify-center">
      {favorite.length > 0 ? (
        favorite.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))
      ) : (
        <div className="w-full text-center mt-20">
          <h2 className="text-3xl font-bold text-orange-400">
            ❤️ No Favorite Recipes
          </h2>
          <p className="text-gray-400 mt-3">
            Add your favorite recipes to see them here.
          </p>
        </div>
      )}
    </div>
  );
};

export default Fav;