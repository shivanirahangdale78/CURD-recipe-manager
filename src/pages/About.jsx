const About = () => {
  return (
    <div className="max-w-5xl mx-auto py-12 px-6 text-white">
      <h1 className="text-4xl font-bold text-orange-400 mb-6">
        About Recipe Manager
      </h1>

      <p className="text-lg text-gray-300 leading-8">
        Recipe Manager is a modern CRUD application built with React.js.
        It helps users create, update, delete, and organize recipes in one place.
        The application is designed with a clean, responsive interface to make
        recipe management simple and enjoyable.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mt-12">
        <div className="bg-gray-700 p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-semibold text-orange-400">
            🍽️ Easy to Use
          </h2>
          <p className="mt-3 text-gray-300">
            Add and manage your favorite recipes with just a few clicks.
          </p>
        </div>

        <div className="bg-gray-700 p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-semibold text-orange-400">
            ⚡ Fast Performance
          </h2>
          <p className="mt-3 text-gray-300">
            Built with React for a smooth and responsive user experience.
          </p>
        </div>

        <div className="bg-gray-700 p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-semibold text-orange-400">
            ❤️ Favorites
          </h2>
          <p className="mt-3 text-gray-300">
            Save your most-loved recipes for quick access anytime.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;