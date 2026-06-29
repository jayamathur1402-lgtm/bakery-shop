import { Link } from "react-router-dom";
function Hero(){
    return(
        <section className="h-screen bg-cover bg-center flex item-center justify-center text-center px-6"
        style={{
            backgroundImage:
            "url('https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
        <div className="bg-white/70 p-10 rounded-3xl shadow-xl">
        <h1 className="text-5xl font-bold  text- [#6B4226]">
            Freshly Bakes Every Morning
        </h1>
        <p className="mt-6 text-lg">
            Cakes • Pastries • Artisan Bread
        </p>
        <Link to="/products">
        <button className="mt-8 bg-[#6B4226] text-white px-8 py-4 rounded-full hover:bg-pink-500 transition">
            Shop Now
        </button>
        </Link>
        </div>
        </section>
    )
}
export default Hero;