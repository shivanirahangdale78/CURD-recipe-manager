import { Link } from "react-router-dom";

const RecipeCard = ({ recipe }) => {
  const { id, image, title, desc, chef } = recipe;

  return (
    <Link
      to={`/recipes/details/${id}`}
      className="w-full sm:w-[45%] md:w-[30%] lg:w-[23%] bg-gray-700 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:scale-105 duration-300"
    >
      <img
        className="w-full h-52 object-cover"
        src={image}
        alt={title}
      />

      <div className="p-4">
        <h2 className="text-xl font-bold text-orange-400">
          {title}
        </h2>

        <p className="text-sm text-gray-300 mt-1">
          By {chef}
        </p>

        <p className="text-gray-400 mt-3">
          {desc.slice(0, 80)}...
          <span className="text-blue-400 ml-1">Read More</span>
        </p>
      </div>
    </Link>
  );
};

export default RecipeCard;