import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { breads } from "../data/Products";

function Breads() {
  const breads = [
    {
      name: "Sourdough Bread",
      image:
        "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=900&q=80",
      price: 249,
    },
    {
      name: "Whole Wheat Bread",
      image:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
      price: 199,
    },
    {
      name: "Garlic Bread Loaf",
      image:
        "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=900&q=80",
      price: 229,
    },
    {
      name: "Multigrain Bread",
      image:
        "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=900&q=80",
      price: 279,
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-[#FFF3F6] py-24 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-[#6B4226]">
          Artisan Breads
        </h1>

        <p className="mt-6 text-lg text-gray-700 max-w-3xl mx-auto px-6">
          Freshly baked artisan breads made with premium flour, natural
          ingredients, and traditional baking techniques.
        </p>
      </section>

      {/* Product Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <Link
          to="/products"
          className="inline-block mb-10 bg-[#6B4226] text-white px-6 py-3 rounded-full hover:bg-pink-500 transition"
        >
          ← Back to Products
        </Link>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {breads.map((bread, index) => (
            <ProductCard
              key={index}
              name={bread.name}
              image={bread.image}
              price={bread.price}
            />
          ))}
        </div>
      </section>

      {/* Why Our Bread */}
      <section className="bg-[#FFF8F2] py-20">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-5xl font-bold text-center text-[#6B4226] mb-16">
            Why Choose Our Bread?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-8 rounded-3xl shadow-lg text-center hover:-translate-y-2 transition duration-300">

              <div className="text-5xl mb-5">
                🌾
              </div>

              <h3 className="text-2xl font-bold mb-4">
                Premium Flour
              </h3>

              <p className="leading-7 text-gray-700">
                We use carefully selected high-quality flour to create
                soft, flavorful, and nutritious breads.
              </p>

            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg text-center hover:-translate-y-2 transition duration-300">

              <div className="text-5xl mb-5">
                🍞
              </div>

              <h3 className="text-2xl font-bold mb-4">
                Fresh Every Morning
              </h3>

              <p className="leading-7 text-gray-700">
                Every loaf is baked fresh each morning so you enjoy
                maximum freshness and taste.
              </p>

            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg text-center hover:-translate-y-2 transition duration-300">

              <div className="text-5xl mb-5">
                ❤️
              </div>

              <h3 className="text-2xl font-bold mb-4">
                Handmade Daily
              </h3>

              <p className="leading-7 text-gray-700">
                Our experienced bakers prepare every loaf with care,
                passion, and traditional baking methods.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* Popular Choices */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-5xl font-bold text-[#6B4226] mb-14">
            Customer Favorites
          </h2>

          <div className="grid md:grid-cols-4 gap-8">

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
              <div className="text-5xl mb-4">🥖</div>
              <h3 className="font-bold text-xl">
                Sourdough
              </h3>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
              <div className="text-5xl mb-4">🍞</div>
              <h3 className="font-bold text-xl">
                Whole Wheat
              </h3>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
              <div className="text-5xl mb-4">🧄</div>
              <h3 className="font-bold text-xl">
                Garlic Bread
              </h3>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
              <div className="text-5xl mb-4">🌾</div>
              <h3 className="font-bold text-xl">
                Multigrain
              </h3>
            </div>

          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#6B4226] py-20 text-white">

        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-5xl font-bold mb-6">
            Taste Freshly Baked Bread
          </h2>

          <p className="text-lg mb-8">
            Bring home warm artisan breads baked fresh every day
            using authentic recipes and premium ingredients.
          </p>

          <button
            onClick={() => alert("Item added to your cart!")}
            className="bg-pink-500 hover:bg-pink-400 px-10 py-4 rounded-full text-lg transition duration-300 shadow-lg"
          >
            Shop Bread
          </button>

        </div>

      </section>
    </>
  );
}

export default Breads;