
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import CategoryCard from '../components/CategoryCard';

function Home(){
  const featuredProducts =[
    {
      title: "Delicious Cakes",
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
      description:
        "Celebrate every special moment with our handcrafted cakes made from premium ingredients.",
      link: "/cakes",
    },
    {
      title: "Fresh Pastries",
      image:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
      description:
        "Light, buttery, and freshly baked pastries that melt in your mouth.",
      link: "/pastries",
    },
    {
      title: "Artisan Breads",
      image:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
      description:
        "Traditional artisan breads baked daily for a warm homemade experience.",
      link: "/breads",
    },
  ];
  return(
    <>
    <Hero />
    {/*Our Story*/}
    <section className='max-w-7xl mx-auto px-6 py-20'>
      <div className='grid md:grid-cols-2 gap-12 items-center'>
        <img
        src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=900&q=80"
        alt='Bakery'
        className='rounded-3xl shadow-xl'
        />
        <div>
          <h2 className='text-4xl font-bold text-[#6B4226] mb-6'>
            Our Story
          </h2>

          <p className='text-gray-700 leading-8 mb-6'>
            Sweet Crumbs began with a simple dream—to bring families together
              over freshly baked treats. Every loaf, pastry, and cake is crafted
              using time-honored recipes, premium ingredients, and plenty of
              love.
          </p>

          <p className='text-gray-700 leading-8 mb-8'>
            Whether you're celebrating a birthday or enjoying your morning
              coffee, we're here to make every bite memorable.
          </p>

          <Link to="/about">
          <button className='bg-[#6B4226] hover:bg-pink-500 text-white px-8 py-3 rounded-full transition duration-300 shadow-lg'>
            Learn More
          </button>
          </Link>
        </div>
      </div>
    </section>

    {/*Featured Products*/}
    <section className='bg-[#6B4226] py-20'>
    <div className='max-w-7xl mx-auto px-6'>
      <div className='text-center mb-16'>
        <h2 className='text-5xl font-bold text-[#6B4226]'>
          Featured Products
        </h2>

        <p className='mt-4 text-gray-600 text-lg'>
          Discover our customers' favorite baked delights.
        </p>
      </div>
        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-10'>
          {featuredProducts.map((product,index)=>{
            <CategoryCard
               key={index}
               title={product.title}
               image={product.image}
               description={product.description}
               link={product.link}
               />
          })}
        </div>


    </div>

    </section>

    {/*Why Choose Us*/}
    <section className='max-w-7xl mx-auto py-20 px-6'>
      <h2 className='text-center text-5xl font-bold  text-[#6B4226] mb-14'>
        Why Choose Sweet Crumbs?
      </h2>

      <div className='grid md:grid-cols-2 lg:grid-cols-4 gap-8'>
        <div className='bg-white p-8 rounded-3xl shadow-lg text-center hover:translate-y-2 transition'>
           <div className="text-5xl mb-4">
              🍰
            </div>

            <h3 className='text-xl font-bold mb-3'>
              Fresh Every Day
            </h3>

            <p>
               We bake everything fresh each morning using premium ingredients.
            </p>
        </div>
         <div className='bg-white p-8 rounded-3xl shadow-lg text-center hover:-translate-y-2 transition'>
          <div className='text-5xl mb-4'>
              ❤️
          </div>

           <h3 className="text-xl font-bold mb-3">
              Handmade with Love
            </h3>

            <p>
              Every item is handcrafted with passion and attention to detail.
            </p>

          </div>
            <div className="bg-white p-8 rounded-3xl shadow-lg text-center hover:-translate-y-2 transition">

            <div className="text-5xl mb-4">
              🚚
            </div>

            <h3 className="text-xl font-bold mb-3">
              Fast Delivery
            </h3>

            <p>
              Enjoy quick and reliable delivery for your favorite treats.
            </p>

          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg text-center hover:-translate-y-2 transition">

            <div className="text-5xl mb-4">
              ⭐
            </div>

            <h3 className="text-xl font-bold mb-3">
              Premium Quality
            </h3>

            <p>
              We never compromise on taste, freshness, or quality.
            </p>

          </div>

        </div>

      </section>

          {/* Call To Action */}
      <section className="bg-[#6B4226] text-white py-20">

        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-5xl font-bold mb-6">
            Ready to Taste Happiness?
          </h2>

          <p className="text-lg mb-8">
            Browse our collection of freshly baked cakes, pastries, and artisan
            breads made just for you.
          </p>

          <Link to="/products">

            <button className="bg-pink-500 hover:bg-pink-400 px-10 py-4 rounded-full text-lg transition shadow-lg">

              Shop Now

            </button>

          </Link>

        </div>

      </section>
    </>
  );
}

export default Home;
    
  