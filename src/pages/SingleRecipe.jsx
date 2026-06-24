
import { useContext, useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { recipecontext } from "../context/RecipeContext";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const SingleRecipe = () => {
  const { data, setdata } = useContext(recipecontext);
  const navigate = useNavigate();
  const params = useParams();

  // Find current recipe
  const recipe = data.find((recipe) => params.id == recipe.id);

  // React Hook Form setup
  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      title: recipe?.title,
      chef: recipe?.chef,
      image: recipe?.image,
      desc: recipe?.desc,
      ingr: recipe?.ingr,
    },
  });

  // Update recipe
  const Updatehandler = (updatedRecipe) => {
    const index = data.findIndex((r) => params.id == r.id);
    const copydata = [...data];
    copydata[index] = { ...copydata[index], ...updatedRecipe };
    setdata(copydata);
    localStorage.setItem("recipe", JSON.stringify(copydata));
    toast.success("Recipe Updated!");
  };

  const DeleteHandler = () => {
  // 1️⃣ Remove recipe from main data
  const filterdata = data.filter((r) => r.id != params.id);
  setdata(filterdata);
  localStorage.setItem("recipe", JSON.stringify(filterdata));

  // 2️⃣ Also remove recipe from favorites if it exists
  const updatedFavs = favorites.filter((f) => f.id != params.id);
  setFavorites(updatedFavs);
  localStorage.setItem("fav", JSON.stringify(updatedFavs));

  toast.success("Recipe deleted!");
  navigate("/recipes");
};

  // Favorite state
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("fav")) || []
  );


  // Check if this recipe is already favorite
  const isFavorite = favorites.some((f) => f.id == recipe?.id);

  // Add to favorite
  const FavHandler = () => {
    if (!isFavorite) {
      const updatedFavs = [...favorites, recipe];
      setFavorites(updatedFavs);
      localStorage.setItem("fav", JSON.stringify(updatedFavs));
    }
  };

  // Remove from favorite
  const UnFavHandler = () => {
    const updatedFavs = favorites.filter((f) => f.id !== recipe?.id);
    setFavorites(updatedFavs);
    localStorage.setItem("fav", JSON.stringify(updatedFavs));
  };

  // Keep React Hook Form updated if recipe changes
  useEffect(() => {
    reset({
      title: recipe?.title,
      chef: recipe?.chef,
      image: recipe?.image,
      desc: recipe?.desc,
      ingr: recipe?.ingr,
    });
  }, [recipe, reset]);

  return recipe ? (
    <div className="w-full flex">
      <div className="relative left w-1/2 p-10">
        {isFavorite ? (
          <i
            onClick={UnFavHandler}
            className="right-[5%] absolute text-3xl text-pink-500 ri-heart-fill"
          ></i>
        ) : (
          <i
            onClick={FavHandler}
            className="right-[5%] absolute text-3xl text-pink-500 ri-heart-line"
          ></i>
        )}

        <h1 className="text-5xl font-black">{recipe.title}</h1>
        <img className="h-[20vh]" src={recipe.image} alt="" />
      </div>

      <form
        className="right w-1/2 p-2"
        onSubmit={handleSubmit(Updatehandler)}
      >
        <input
          className="block border-b outline-0 p-2"
          {...register("image")}
          type="url"
          placeholder="Enter Image url"
        />
        <input
          className="block border-b outline-0 p-2"
          {...register("title")}
          type="text"
          placeholder="Recipe Title"
        />
        <input
          className="block border-b outline-0 p-2"
          {...register("chef")}
          type="text"
          placeholder="Chef Name"
        />
        <textarea
          className="block border-b outline-0 p-2"
          {...register("desc")}
          placeholder="Description"
        ></textarea>
        <textarea
          className="block border-b outline-0 p-2"
          {...register("ingr")}
          placeholder="Ingredients, separated by commas"
        ></textarea>
        <select
          className="block border-b outline-0 p-2"
          {...register("category")}
        >
          <option value="breakfast">Breakfast</option>
          <option value="lunch">Lunch</option>
          <option value="dinner">Dinner</option>
        </select>

        <button className="mt-5 block bg-green-900 px-4 py-2 rounded">
          Update Recipe
        </button>
        <button
          type="button"
          onClick={DeleteHandler}
          className="mt-5 block bg-red-900 px-4 py-2 rounded"
        >
          Delete Recipe
        </button>
      </form>
    </div>
  ) : (
    "loading..."
  );
};

export default SingleRecipe;