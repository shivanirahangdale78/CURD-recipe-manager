import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-[80vh] flex flex-col justify-center">

      {/* Hero Section */}
      <div className="text-center py-20">
        <h1 className="text-5xl font-bold text-orange-400">
          🍽️ Welcome to Recipe Manager
        </h1>

        <p className="text-gray-300 mt-6 text-lg max-w-2xl mx-auto">
          Organize your favorite recipes in one place.
          Create, edit, update and delete recipes with a clean and
          responsive interface.
        </p>

        <div className="mt-10 flex justify-center gap-5">
          <Link
            to="/recipes"
            className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg font-semibold duration-300"
          >
            Explore Recipes
          </Link>

          <Link
            to="/create"
            className="border border-orange-400 hover:bg-orange-400 hover:text-black px-6 py-3 rounded-lg font-semibold duration-300"
          >
            Add Recipe
          </Link>
        </div>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-8 mt-10">

        <div className="bg-gray-700 p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-semibold text-orange-400">
            ➕ Add Recipes
          </h2>
          <p className="text-gray-300 mt-3">
            Save your favorite recipes quickly and easily.
          </p>
        </div>

        <div className="bg-gray-700 p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-semibold text-orange-400">
            ✏️ Edit Recipes
          </h2>
          <p className="text-gray-300 mt-3">
            Update recipe details whenever you want.
          </p>
        </div>

        <div className="bg-gray-700 p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-semibold text-orange-400">
            ❤️ Favorites
          </h2>
          <p className="text-gray-300 mt-3">
            Mark your favorite recipes and access them instantly.
          </p>
        </div>

      </div>

      {/* Footer */}
      <div className="text-center mt-20 text-gray-400">
        <p>Built with ❤️ using React & Tailwind CSS</p>
        <p className="mt-2">© 2026 Recipe Manager</p>
      </div>

    </div>
  );
};

export default Home;