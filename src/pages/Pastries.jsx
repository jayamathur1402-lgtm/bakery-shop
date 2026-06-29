import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { pastries } from "../data/Products";

function Pastries() {
  const pastries = [
    {
      name: "Butter Croissant",
      image:
        "https://images.unsplash.com/photo-1555507036-ab794f4ade12?auto=format&fit=crop&w=900&q=80",
      price: 149,
    },
    {
      name: "Chocolate Éclair",
      image:
        "https://images.unsplash.com/photo-1623334044303-241021148842?auto=format&fit=crop&w=900&q=80",
      price: 199,
    },
    {
      name: "Fruit Danish",
      image:
        "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=900&q=80",
      price: 179,
    },
    {
      name: "Cinnamon Roll",
      image:
        "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=900&q=80",
      price: 159,
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-[#FFF3F6] py-24 text-center">

        <h1 className="text-5xl md:text-6xl font-bold text-[#6B4226]">
          Fresh Pastries
        </h1>

        <p className="mt-6 text-lg text-gray-700 max-w-3xl mx-auto px-6">
          Flaky, buttery, and freshly baked pastries made every morning
          to brighten your day.
        </p>

      </section>

      {/* Products */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <Link
          to="/products"
          className="inline-block mb-10 bg-[#6B4226] text-white px-6 py-3 rounded-full hover:bg-pink-500 transition"
        >
          ← Back to Products
        </Link>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {pastries.map((item, index) => (
            <ProductCard
              key={index}
              name={item.name}
              image={item.image}
              price={item.price}
            />
          ))}

        </div>

      </section>

      {/* Why Choose Our Pastries */}
      <section className="bg-[#FFF8F2] py-20">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-5xl font-bold text-center text-[#6B4226] mb-16">
            Why Our Pastries?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-8 rounded-3xl shadow-lg text-center hover:-translate-y-2 transition">

              <div className="text-5xl mb-5">
                🥐
              </div>

              <h3 className="text-2xl font-bold mb-4">
                Flaky & Crispy
              </h3>

              <p>
                Every pastry is baked to golden perfection with buttery,
                flaky layers.
              </p>

            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg text-center hover:-translate-y-2 transition">

              <div className="text-5xl mb-5">
                ☕
              </div>

              <h3 className="text-2xl font-bold mb-4">
                Perfect With Coffee
              </h3>

              <p>
                Enjoy our pastries alongside your favorite coffee
                for the perfect breakfast.
              </p>

            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg text-center hover:-translate-y-2 transition">

              <div className="text-5xl mb-5">
                🍓
              </div>

              <h3 className="text-2xl font-bold mb-4">
                Fresh Fillings
              </h3>

              <p>
                Filled with rich chocolate, fresh fruits,
                cream, and premium ingredients.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="bg-[#6B4226] text-white py-20">

        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-5xl font-bold mb-6">
            Fresh Out of the Oven
          </h2>

          <p className="text-lg mb-8">
            Treat yourself to buttery croissants, creamy éclairs,
            danishes, and cinnamon rolls made fresh every day.
          </p>

          <button
            onClick={() => alert("Item added to your cart!")}
            className="bg-pink-500 hover:bg-pink-400 px-10 py-4 rounded-full text-lg transition duration-300 shadow-lg"
          >
            Order Pastries
          </button>

        </div>

      </section>
    </>
  );
}

export default Pastries;