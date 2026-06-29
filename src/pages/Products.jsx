

import CategoryCard from "../components/CategoryCard";


function Products() {
  const categories = [
    {
      title: "Delicious Cakes",
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
      description:
        "Celebrate every occasion with our handcrafted cakes. From classic chocolate to elegant wedding cakes, every slice is made with love.",
      link: "/cakes",
    },
    {
      title: "Fresh Pastries",
      image:
        "https://images.unsplash.com/photo-1555507036-ab794f4ade12?auto=format&fit=crop&w=900&q=80",
      description:
        "Enjoy buttery croissants, creamy éclairs, fruit danishes, and other freshly baked pastries prepared every morning.",
      link: "/pastries",
    },
    {
      title: "Artisan Breads",
      image:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
      description:
        "Fresh artisan breads baked daily using traditional recipes and premium ingredients for incredible flavor.",
      link: "/breads",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-[#FFF3F6] py-24 text-center">

        <h1 className="text-5xl md:text-6xl font-bold text-[#6B4226]">
          Our Products
        </h1>

        <p className="mt-6 text-lg text-gray-700 max-w-3xl mx-auto px-6">
          Explore our handcrafted collection of cakes, pastries, and artisan
          breads baked fresh every day.
        </p>

      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-10">

          {categories.map((category, index) => (
            <CategoryCard
              key={index}
              title={category.title}
              image={category.image}
              description={category.description}
              link={category.link}
            />
          ))}

        </div>

      </section>

      {/* Why Choose Our Bakery */}
      <section className="bg-[#FFF8F2] py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <h2 className="text-5xl font-bold text-[#6B4226]">
              Why Choose Our Bakery?
            </h2>

            <p className="mt-5 text-lg text-gray-600">
              Every product is prepared with quality ingredients and genuine
              passion.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:-translate-y-2 transition duration-300">

              <div className="text-5xl mb-4">
                🍞
              </div>

              <h3 className="text-xl font-bold mb-4">
                Fresh Daily
              </h3>

              <p>
                Freshly baked every morning to ensure the best taste and
                quality.
              </p>

            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:-translate-y-2 transition duration-300">

              <div className="text-5xl mb-4">
                🧈
              </div>

              <h3 className="text-xl font-bold mb-4">
                Premium Ingredients
              </h3>

              <p>
                We use only the finest butter, flour, chocolate, and fresh
                fruits.
              </p>

            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:-translate-y-2 transition duration-300">

              <div className="text-5xl mb-4">
                ❤️
              </div>

              <h3 className="text-xl font-bold mb-4">
                Handmade
              </h3>

              <p>
                Every cake and pastry is handcrafted by our experienced bakers.
              </p>

            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:-translate-y-2 transition duration-300">

              <div className="text-5xl mb-4">
                ⭐
              </div>

              <h3 className="text-xl font-bold mb-4">
                Customer Favorite
              </h3>

              <p>
                Thousands of happy customers trust us for every celebration.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Call To Action */}
      <section className="bg-[#6B4226] text-white py-20">

        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-5xl font-bold mb-6">
            Freshly Baked Happiness
          </h2>

          <p className="text-lg mb-8">
            Discover delicious cakes, buttery pastries, and artisan breads made
            with love every single day.
          </p>

          <button
            onClick={() => alert("Browse our delicious bakery collection!")}
            className="bg-pink-500 hover:bg-pink-400 px-10 py-4 rounded-full text-lg transition duration-300 shadow-lg"
          >
            Explore More
          </button>

        </div>

      </section>
    </>
  );
}

export default Products;