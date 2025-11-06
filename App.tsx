import { Phone, MessageCircle, Facebook, MapPin, Clock, ChefHat, Utensils, Cake, Home } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-orange-50">
      <header className="bg-gradient-to-r from-amber-500 to-orange-600 text-white sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <ChefHat className="w-8 h-8" />
            <div>
              <h1 className="text-2xl font-bold">De-Light Kitchen</h1>
              <p className="text-xs text-orange-100">Taste that makes you smile!</p>
            </div>
          </div>
          <nav className="hidden md:flex gap-6">
            <a href="#menu" className="hover:text-orange-200 transition">Menu</a>
            <a href="#services" className="hover:text-orange-200 transition">Services</a>
            <a href="#about" className="hover:text-orange-200 transition">About</a>
            <a href="#contact" className="hover:text-orange-200 transition">Contact</a>
          </nav>
          <a
            href="https://wa.me/2348074128674"
            className="bg-white text-orange-600 px-4 py-2 rounded-full font-semibold hover:bg-orange-100 transition flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            Order Now
          </a>
        </div>
      </header>

      <section className="bg-gradient-to-br from-amber-400 via-orange-500 to-amber-600 text-white py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">Craving Something Delicious?</h2>
          <p className="text-xl md:text-2xl mb-8 text-orange-100">
            From steamy Egusi to spicy Jollof — every bite is pure delight.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/2348074128674"
              className="bg-white text-orange-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-100 transition shadow-xl flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              Order on WhatsApp
            </a>
            <a
              href="#menu"
              className="bg-orange-800 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-900 transition shadow-xl"
            >
              View Menu
            </a>
          </div>
        </div>
      </section>

      <section id="menu" className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-amber-900 mb-2">Our Menu</h2>
            <p className="text-gray-600">Fresh, authentic Nigerian flavors</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-orange-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
              <div className="flex items-center gap-3 mb-4">
                <Utensils className="w-8 h-8 text-amber-600" />
                <h3 className="text-2xl font-bold text-amber-900">Soups</h3>
              </div>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold">•</span>
                  <span className="text-gray-700">Egusi Soup</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold">•</span>
                  <span className="text-gray-700">White Soup</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold">•</span>
                  <span className="text-gray-700">Banga Soup</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold">•</span>
                  <span className="text-gray-700">Vegetable Soup</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold">•</span>
                  <span className="text-gray-700">Ogbono Soup</span>
                </li>
              </ul>
            </div>

            <div className="bg-orange-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
              <div className="flex items-center gap-3 mb-4">
                <ChefHat className="w-8 h-8 text-amber-600" />
                <h3 className="text-2xl font-bold text-amber-900">Main Dishes</h3>
              </div>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold">•</span>
                  <span className="text-gray-700">Fried Rice</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold">•</span>
                  <span className="text-gray-700">Jollof Rice</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold">•</span>
                  <span className="text-gray-700">White Rice & Stew</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold">•</span>
                  <span className="text-gray-700">Pepper Soup</span>
                </li>
              </ul>
            </div>

            <div className="bg-orange-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
              <div className="flex items-center gap-3 mb-4">
                <Cake className="w-8 h-8 text-amber-600" />
                <h3 className="text-2xl font-bold text-amber-900">Snacks</h3>
              </div>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold">•</span>
                  <span className="text-gray-700">Meat Pie</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold">•</span>
                  <span className="text-gray-700">Doughnut</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 font-bold">•</span>
                  <span className="text-gray-700">Popcorn</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-16 px-4 bg-gradient-to-br from-orange-100 to-amber-100">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-amber-900 mb-2">Our Services</h2>
            <p className="text-gray-600">We're here to serve you</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md text-center hover:shadow-xl transition">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Utensils className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="font-bold text-lg text-gray-800 mb-2">Dine-in</h3>
              <p className="text-gray-600 text-sm">Enjoy your meal in our cozy space</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md text-center hover:shadow-xl transition">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <ChefHat className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="font-bold text-lg text-gray-800 mb-2">Takeaway</h3>
              <p className="text-gray-600 text-sm">Quick pickup for meals on the go</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md text-center hover:shadow-xl transition">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Cake className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="font-bold text-lg text-gray-800 mb-2">Event Catering</h3>
              <p className="text-gray-600 text-sm">Making your events memorable</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md text-center hover:shadow-xl transition">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Home className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="font-bold text-lg text-gray-800 mb-2">Home Delivery</h3>
              <p className="text-gray-600 text-sm">Fresh meals delivered in Akure</p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-amber-900 mb-4">About Us</h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              De-Light Kitchen & Confectionery brings home-cooked Nigerian flavors to Jegele, Akure.
              We cook fresh daily with quality ingredients and serve warm, friendly portions for families and events.
            </p>
            <div className="mt-8 inline-block bg-orange-50 px-8 py-6 rounded-2xl">
              <p className="text-orange-900 font-semibold text-xl italic">
                "Come taste the difference — fresh, affordable, and made with love."
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-2xl p-8 mt-12">
            <div className="flex items-center gap-3 mb-4">
              <Clock className="w-8 h-8" />
              <h3 className="text-2xl font-bold">Opening Hours</h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-white/10 rounded-lg p-4">
                <p className="font-semibold mb-1">Monday - Saturday</p>
                <p className="text-orange-100">8:00 AM – 9:00 PM</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <p className="font-semibold mb-1">Sunday</p>
                <p className="text-orange-100">1:00 PM – 8:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 px-4 bg-gradient-to-br from-orange-100 to-amber-100">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-amber-900 mb-2">Get In Touch</h2>
            <p className="text-gray-600">We'd love to hear from you</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-amber-900 mb-6">Contact Information</h3>

              <div className="space-y-4">
                <a href="tel:+2349135488993" className="flex items-start gap-4 p-4 hover:bg-orange-50 rounded-lg transition group">
                  <div className="bg-orange-100 p-3 rounded-full group-hover:bg-orange-200 transition">
                    <Phone className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Call Us</p>
                    <p className="text-gray-600">09135488993</p>
                  </div>
                </a>

                <a href="https://wa.me/2348074128674" className="flex items-start gap-4 p-4 hover:bg-orange-50 rounded-lg transition group">
                  <div className="bg-green-100 p-3 rounded-full group-hover:bg-green-200 transition">
                    <MessageCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">WhatsApp</p>
                    <p className="text-gray-600">08074128674</p>
                  </div>
                </a>

                <a href="https://www.facebook.com/genny.tobechukwu.5" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 p-4 hover:bg-orange-50 rounded-lg transition group">
                  <div className="bg-blue-100 p-3 rounded-full group-hover:bg-blue-200 transition">
                    <Facebook className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Facebook</p>
                    <p className="text-gray-600">Visit our page</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-amber-900 mb-6">Visit Us</h3>

              <div className="flex items-start gap-4 p-4 bg-orange-50 rounded-lg">
                <div className="bg-orange-100 p-3 rounded-full flex-shrink-0">
                  <MapPin className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800 mb-2">Our Location</p>
                  <p className="text-gray-600 leading-relaxed">
                    BCAL. JAT, KM 6, Akure–Ado Road<br />
                    Jegele, Akure<br />
                    Ondo State, Nigeria
                  </p>
                </div>
              </div>

              <div className="mt-6 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl p-6 text-center">
                <p className="text-lg font-semibold mb-3">Ready to order?</p>
                <a
                  href="https://wa.me/2348074128674?text=Hello%20De-Light%20Kitchen%2C%20I%20would%20like%20to%20place%20an%20order."
                  className="inline-flex items-center gap-2 bg-white text-orange-600 px-6 py-3 rounded-full font-bold hover:bg-orange-100 transition"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chat with us on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gradient-to-r from-amber-900 to-orange-900 text-white py-8 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <ChefHat className="w-6 h-6" />
            <p className="text-xl font-bold">De-Light Kitchen & Confectionery</p>
          </div>
          <p className="text-orange-200 mb-4">Taste that makes you smile!</p>
          <p className="text-orange-300 text-sm">
            © {new Date().getFullYear()} De-Light Kitchen & Confectionery. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
