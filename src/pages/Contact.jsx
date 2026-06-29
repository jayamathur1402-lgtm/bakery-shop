function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
  };

  const subscribeNewsletter = () => {
    alert("Thank you for subscribing!");
  };

  return (
    <>
      {/* Hero Section */}
      <section className="bg-[#FFF3F6] py-24 text-center">

        <h1 className="text-5xl md:text-6xl font-bold text-[#6B4226]">
          Contact Us
        </h1>

        <p className="mt-6 text-lg text-gray-700 max-w-3xl mx-auto px-6">
          We'd love to hear from you. Whether you have a question,
          want to place a custom order, or simply say hello,
          we're always happy to help.
        </p>

      </section>

      {/* Contact Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Contact Form */}
          <div className="bg-white rounded-3xl shadow-xl p-10">

            <h2 className="text-3xl font-bold text-[#6B4226] mb-8">
              Send Us a Message
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              <input
                type="text"
                placeholder="Your Name"
                required
                className="w-full border border-gray-300 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-pink-400"
              />

              <input
                type="email"
                placeholder="Your Email"
                required
                className="w-full border border-gray-300 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-pink-400"
              />

              <textarea
                rows="6"
                placeholder="Your Message"
                required
                className="w-full border border-gray-300 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-pink-400"
              />

              <button
                type="submit"
                className="bg-[#6B4226] hover:bg-pink-500 text-white px-8 py-4 rounded-full transition duration-300"
              >
                Send Message
              </button>

            </form>

          </div>

          {/* Contact Information */}
          <div>

            <div className="bg-white rounded-3xl shadow-xl p-10 mb-8">

              <h2 className="text-3xl font-bold text-[#6B4226] mb-8">
                Bakery Information
              </h2>

              <div className="space-y-5 text-lg">

                <p>
                  📍 <strong>Address:</strong><br />
                  123 Sweet Street,<br />
                  Downtown Bakery Lane,<br />
                  New Delhi, India
                </p>

                <p>
                  📞 <strong>Phone:</strong><br />
                  +91 98765 43210
                </p>

                <p>
                  📧 <strong>Email:</strong><br />
                  hello@sweetcrumbs.com
                </p>

                <p>
                  🕒 <strong>Opening Hours:</strong><br />
                  Monday – Saturday<br />
                  7:00 AM – 7:00 PM
                </p>

              </div>

            </div>

            {/* Google Map Placeholder */}
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">

              <div className="h-80 bg-gray-200 flex items-center justify-center">

                <div className="text-center">

                  <div className="text-6xl mb-4">
                    🗺️
                  </div>

                  <h3 className="text-2xl font-bold text-gray-700">
                    Google Map Placeholder
                  </h3>

                  <p className="mt-2 text-gray-500">
                    Replace this with an embedded Google Map.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* FAQ */}
      <section className="bg-[#FFF8F2] py-20">

        <div className="max-w-5xl mx-auto px-6">

          <h2 className="text-5xl font-bold text-center text-[#6B4226] mb-14">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">

            <div className="bg-white rounded-2xl shadow-lg p-6">

              <h3 className="text-xl font-bold mb-3">
                Do you make custom cakes?
              </h3>

              <p>
                Yes! We create custom birthday, anniversary,
                and wedding cakes based on your preferences.
              </p>

            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">

              <h3 className="text-xl font-bold mb-3">
                Do you offer home delivery?
              </h3>

              <p>
                Absolutely! We deliver fresh bakery products
                across the city.
              </p>

            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">

              <h3 className="text-xl font-bold mb-3">
                Can I place bulk orders?
              </h3>

              <p>
                Yes, we happily accept party,
                office, and event orders.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Newsletter */}
      <section className="bg-[#6B4226] text-white py-20">

        <div className="max-w-3xl mx-auto text-center px-6">

          <h2 className="text-5xl font-bold mb-6">
            Join Our Newsletter
          </h2>

          <p className="mb-8 text-lg">
            Receive updates about new bakery items,
            seasonal offers, and exclusive discounts.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center">

            <input
              type="email"
              placeholder="Enter your email"
              className="px-6 py-4 rounded-full text-black w-full md:w-96"
            />

            <button
              onClick={subscribeNewsletter}
              className="bg-pink-500 hover:bg-pink-400 px-8 py-4 rounded-full transition duration-300"
            >
              Subscribe
            </button>

          </div>

        </div>

      </section>
    </>
  );
}

export default Contact;