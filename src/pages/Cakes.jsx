

import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { cakes } from "../data/Products";

function Cakes() {
  const cakes = [
    {
      name: "Chocolate Truffle Cake",
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
      price: 799,
    },
    {
      name: "Red Velvet Cake",
      image:
        "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=900&q=80",
      price: 899,
    },
    {
      name: "Strawberry Delight Cake",
      image:
        "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=80",
      price: 749,
    },
    {
      name: "Vanilla Celebration Cake",
      image:
        "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=900&q=80",
      price: 699,
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-[#FFF3F6] py-24 text-center">

        <h1 className="text-5xl md:text-6xl font-bold text-[#6B4226]">
          Delicious Cakes
        </h1>

        <p className="mt-6 text-lg text-gray-700 max-w-3xl mx-auto px-6">
          Freshly baked cakes crafted for birthdays, weddings,
          anniversaries, and every sweet celebration.
        </p>

      </section>

      {/* Product Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        {/* Back Button */}
        <Link
          to="/products"
          className="inline-block mb-10 bg-[#6B4226] text-white px-6 py-3 rounded-full hover:bg-pink-500 transition"
        >
          ← Back to Products
        </Link>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {cakes.map((cake, index) => (
            <ProductCard
              key={index}
              name={cake.name}
              image={cake.image}
              price={cake.price}
            />
          ))}

        </div>

      </section>

      {/* Why Our Cakes */}
      <section className="bg-[#FFF8F2] py-20">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-5xl font-bold text-center text-[#6B4226] mb-16">
            Why Our Cakes?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-8 rounded-3xl shadow-lg text-center">

              <div className="text-5xl mb-5">
                🎂
              </div>

              <h3 className="text-2xl font-bold mb-4">
                Freshly Baked
              </h3>

              <p>
                Every cake is baked fresh on order to ensure
                perfect taste and texture.
              </p>

            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg text-center">

              <div className="text-5xl mb-5">
                🍓
              </div>

              <h3 className="text-2xl font-bold mb-4">
                Premium Ingredients
              </h3>

              <p>
                We use fresh cream, rich chocolate,
                seasonal fruits, and premium butter.
              </p>

            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg text-center">

              <div className="text-5xl mb-5">
                ❤️
              </div>

              <h3 className="text-2xl font-bold mb-4">
                Handmade
              </h3>

              <p>
                Every cake is handcrafted by experienced
                pastry chefs with attention to every detail.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="bg-[#6B4226] py-20 text-white">

        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-5xl font-bold mb-6">
            Celebrate Every Occasion
          </h2>

          <p className="text-lg mb-8">
            Order your favorite cake today and make every celebration unforgettable.
          </p>

          <button
            onClick={() => alert("Item added to your cart!")}
            className="bg-pink-500 hover:bg-pink-400 px-10 py-4 rounded-full text-lg transition duration-300"
          >
            Order Now
          </button>

        </div>

      </section>
    </>
  );
}

export default Cakes;