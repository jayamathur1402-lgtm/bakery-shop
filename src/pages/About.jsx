import TeamCard from "../components/TeamCard";

function About(){
  const team = [
     {
      name: "Emma Wilson",
      role: "Head Baker",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "James Carter",
      role: "Pastry Chef",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Sophia Brown",
      role: "Cake Designer",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=600&q=80",
    },
  ];

  return(
    <>
    {/*Hero Banner*/}
    <section className='bg-[FFF3F6] py-24 text-center'>
      <h1 className='text-5xl md:text-6xl font-bold text-[#6B4266]'>
        About Sweet Crumbs
      </h1>

      <p className='mt-6 text-lg max-w-3xl mx-auto text-gray-700 px-6'>
         Every loaf, cake, and pastry tells a story of passion,
          craftsmanship, and love for baking.
      </p>
    </section>

    {/*Our Story*/}
    <section className='max-w-7xl mx-auto px-6 py-20'>
      <div className='grid md:grid-cols-2 gap-12 items-center'>
         <img
            src="https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
            alt="Bakery Kitchen"
            className="rounded-3xl shadow-xl"
          />
           <div>

            <h2 className="text-4xl font-bold text-[#6B4226] mb-6">
              Our Story
            </h2>

            <p className="leading-8 text-gray-700 mb-5">
              Sweet Crumbs started as a small neighborhood bakery with
              one mission—to create unforgettable baked goods using
              fresh ingredients and traditional recipes.
            </p>

            <p className="leading-8 text-gray-700 mb-5">
              Every morning our bakers prepare artisan breads,
              buttery pastries, and celebration cakes with the
              same dedication that inspired our bakery years ago.
            </p>

            <p className="leading-8 text-gray-700">
              Today we proudly serve hundreds of happy customers,
              making birthdays, weddings, anniversaries,
              and everyday moments even sweeter.
            </p>

          </div>

      </div>
    </section>

     {/* Mission & Vision */}
      <section className="bg-[#FFF8F2] py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-2 gap-10">

            <div className="bg-white p-10 rounded-3xl shadow-lg">

              <h2 className="text-3xl font-bold text-[#6B4226] mb-6">
                🌸 Our Mission
              </h2>

              <p className="leading-8 text-gray-700">
                To create premium handcrafted baked goods that bring
                joy to every family while maintaining exceptional
                quality, freshness, and customer satisfaction.
              </p>

            </div>

            <div className="bg-white p-10 rounded-3xl shadow-lg">

              <h2 className="text-3xl font-bold text-[#6B4226] mb-6">
                ⭐ Our Vision
              </h2>

              <p className="leading-8 text-gray-700">
                To become the most loved artisan bakery known for
                creativity, freshness, and unforgettable flavors.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Statistics */}
      <section className="py-20">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-5xl font-bold text-[#6B4226] mb-16">
            Sweet Numbers
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center">

              <h3 className="text-5xl font-bold text-pink-500">
                15+
              </h3>

              <p className="mt-3">
                Years Experience
              </p>

            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center">

              <h3 className="text-5xl font-bold text-pink-500">
                10K+
              </h3>

              <p className="mt-3">
                Happy Customers
              </p>

            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center">

              <h3 className="text-5xl font-bold text-pink-500">
                100+
              </h3>

              <p className="mt-3">
                Bakery Products
              </p>

            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center">

              <h3 className="text-5xl font-bold text-pink-500">
                365
              </h3>

              <p className="mt-3">
                Days of Fresh Baking
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Meet Our Bakers */}
      <section className="bg-[#FFF3F6] py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <h2 className="text-5xl font-bold text-[#6B4226]">
              Meet Our Bakers
            </h2>

            <p className="mt-5 text-lg text-gray-600">
              Passionate professionals creating delicious memories every day.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

            {team.map((member, index) => (
              <TeamCard
                key={index}
                image={member.image}
                name={member.name}
                role={member.role}
              />
            ))}

          </div>

        </div>

      </section>

      {/* Why Customers Love Us */}
      <section className="py-20">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-5xl font-bold text-[#6B4226] mb-14">
            Why Customers Love Us
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-8 rounded-3xl shadow-lg">

              <div className="text-5xl mb-5">
                🍰
              </div>

              <h3 className="text-2xl font-bold mb-4">
                Fresh Ingredients
              </h3>

              <p className="leading-8">
                Every product is made using premium quality ingredients sourced daily.
              </p>

            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg">

              <div className="text-5xl mb-5">
                ❤️
              </div>

              <h3 className="text-2xl font-bold mb-4">
                Handmade
              </h3>

              <p className="leading-8">
                Every loaf and cake is handcrafted with passion and care.
              </p>

            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg">

              <div className="text-5xl mb-5">
                ⭐
              </div>

              <h3 className="text-2xl font-bold mb-4">
                Customer First
              </h3>

              <p className="leading-8">
                We believe every customer deserves a delightful bakery experience.
              </p>

            </div>

          </div>

        </div>

      </section>
    </>
  );
}

export default About;
  