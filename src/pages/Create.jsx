import { nanoid } from "nanoid";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { recipecontext } from "../context/RecipeContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Create = () => {
  const navigate = useNavigate();
  const { data, setdata } = useContext(recipecontext);

  const { register, handleSubmit, reset } = useForm();

  const submitHandler = (recipe) => {
    recipe.id = nanoid();

    const copydata = [...data];
    copydata.push(recipe);

    setdata(copydata);
    localStorage.setItem("recipe", JSON.stringify(copydata));

    toast.success("Recipe Created Successfully!");

    reset();
    navigate("/recipes");
  };

  return (
    <div className="max-w-3xl mx-auto bg-gray-700 p-8 rounded-2xl shadow-xl mt-10">
      <h1 className="text-4xl font-bold text-orange-400 mb-2">
        🍽️ Create New Recipe
      </h1>

      <p className="text-gray-300 mb-8">
        Add your favorite recipe by filling in the details below.
      </p>

      <form
        onSubmit={handleSubmit(submitHandler)}
        className="space-y-5"
      >
        <input
          {...register("image")}
          type="url"
          placeholder="Recipe Image URL"
          className="w-full p-3 rounded-lg bg-gray-800 border border-gray-600 outline-none focus:border-orange-400"
        />

        <input
          {...register("title")}
          type="text"
          placeholder="Recipe Title"
          className="w-full p-3 rounded-lg bg-gray-800 border border-gray-600 outline-none focus:border-orange-400"
        />

        <input
          {...register("chef")}
          type="text"
          placeholder="Chef Name"
          className="w-full p-3 rounded-lg bg-gray-800 border border-gray-600 outline-none focus:border-orange-400"
        />

        <textarea
          {...register("desc")}
          rows="4"
          placeholder="Recipe Description"
          className="w-full p-3 rounded-lg bg-gray-800 border border-gray-600 outline-none focus:border-orange-400"
        />

        <textarea
          {...register("ingr")}
          rows="4"
          placeholder="Ingredients (comma separated)"
          className="w-full p-3 rounded-lg bg-gray-800 border border-gray-600 outline-none focus:border-orange-400"
        />

        <select
          {...register("category")}
          className="w-full p-3 rounded-lg bg-gray-800 border border-gray-600 outline-none focus:border-orange-400"
        >
          <option value="breakfast">🍳 Breakfast</option>
          <option value="lunch">🥗 Lunch</option>
          <option value="dinner">🍝 Dinner</option>
        </select>

        <button
          type="submit"
          className="w-full bg-orange-500 hover:bg-orange-600 duration-300 py-3 rounded-lg font-semibold text-lg"
        >
          Save Recipe
        </button>
      </form>
    </div>
  );
};

export default Create;