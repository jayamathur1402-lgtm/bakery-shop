
import { Link } from 'react-router-dom'

function Footer  ()  {
  return (
    <footer className='bg-black text-white mt-20'>
      <div className='max-w-7xl mx-auto md:grid-cols-4 gap-10 px-8 py-12'>
        <div>
          <h2 className='text-2xl font-bold mb-3'>
            Sweet Crumbs
          </h2>
          <p >
             Freshly baked happiness every day with love,
            quality ingredients, and homemade recipes.
          </p>
        </div>
        <div>
          <h3 className='font-bold mb-4'>
            Quick Links
          </h3>
          <div className='space-y-2'>
            <Link to="/" className="block hover:text-pink-300">
            Home
            </Link>
            <Link to="/about" className="block hover:text-pink-300">
            About
            </Link>
            <Link to="/products" className="block hover:text-pink-300">
            Products
            </Link>
            <Link to="/contact" className="block hover:text-pink-300">
            ontact
            </Link>
          </div>
        </div>
      </div>

      <div>
        <h3 className='font-bold mb-4'>
          Opening Hours
        </h3>
        <p>Monday-Saturday</p>
        <p>7:00 AM - 7:00 PM</p>
        <p>Sunday Closed</p>
      </div>

      <div>
        <h3 className='font-bold mb-4'>
          Follow us
        </h3>
        <div className='flex gap-4 text-2xl'>
          <div className="flex gap-4 text-2xl">

            <span className="cursor-pointer hover:text-pink-300">
              📘
            </span>

            <span className="cursor-pointer hover:text-pink-300">
              📷
            </span>

            <span className="cursor-pointer hover:text-pink-300">
              📌
            </span>

          </div>
        </div>
      </div>

      <div className="border-t border-white/20 text-center py-4">

        © {new Date().getFullYear()} Sweet Crumbs Bakery. All Rights Reserved.

      </div>

    </footer>
  );
}

export default Footer;
   