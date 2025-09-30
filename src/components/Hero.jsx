// import React from "react";
// import SearchForm from "./SearchForm";

// export default function Hero() {
//   return (
//     <section className="relative bg-gradient-to-tr from-indigo-600 to-pink-500 text-white pb-16">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
//           <div>
//             <h1 className="text-3xl sm:text-4xl font-bold leading-tight">Discover great deals on flights, hotels and holidays</h1>
//             <p className="mt-4 text-lg max-w-xl">Plan less, travel more. Compare prices and book with confidence.</p>

//             <div className="mt-6 flex flex-wrap gap-3">
//               <a className="inline-flex items-center gap-2 px-4 py-2 bg-white text-indigo-600 rounded-md font-medium" href="#">Explore Flights</a>
//               <a className="inline-flex items-center gap-2 px-4 py-2 border rounded-md bg-white/10" href="#">Holiday Packages</a>
//             </div>

//             <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
//               <div className="text-center">
//                 <div className="text-2xl font-bold">2.3k+</div>
//                 <div className="text-sm opacity-80">Hotels</div>
//               </div>
//               <div className="text-center">
//                 <div className="text-2xl font-bold">1.2k+</div>
//                 <div className="text-sm opacity-80">Destinations</div>
//               </div>
//               <div className="text-center">
//                 <div className="text-2xl font-bold">99%</div>
//                 <div className="text-sm opacity-80">Satisfied</div>
//               </div>
//               <div className="text-center">
//                 <div className="text-2xl font-bold">24/7</div>
//                 <div className="text-sm opacity-80">Support</div>
//               </div>
//             </div>
//           </div>

//           <div className="hidden lg:block">
//             <div className="rounded-xl overflow-hidden shadow-xl">
//               <img alt="hero" src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=60" className="w-full h-80 object-cover" />
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="px-4 -mt-10">
//         <SearchForm />
//       </div>
//     </section>
//   );
// }
function Hero() {
  return (
    <main className="bg-gray-50">
      {/* Hero Section with Search */}
      <section className="relative bg-[url('https://via.placeholder.com/1600x500.png?text=Wakanow+Hero')] bg-cover bg-center h-[500px] flex items-center justify-center">
        <div className="bg-white shadow-lg rounded-lg w-11/12 md:w-3/4 lg:w-2/3 p-6">
          {/* Tabs */}
          <div className="flex justify-around border-b pb-4 mb-6">
            <button className="flex flex-col items-center text-blue-600 font-semibold border-b-2 border-blue-600">
              <i className="fas fa-plane text-xl mb-1"></i>
              Flight
            </button>
            <button className="flex flex-col items-center text-gray-500 hover:text-blue-600">
              <i className="fas fa-hotel text-xl mb-1"></i>
              Stays
            </button>
            <button className="flex flex-col items-center text-gray-500 hover:text-blue-600">
              <i className="fas fa-umbrella-beach text-xl mb-1"></i>
              Holidays
            </button>
          </div>

          {/* Search Form */}
          <div className="grid md:grid-cols-5 gap-4">
            <input
              type="text"
              placeholder="From"
              className="border rounded px-3 py-2"
            />
            <input
              type="text"
              placeholder="To"
              className="border rounded px-3 py-2"
            />
            <input
              type="date"
              className="border rounded px-3 py-2"
            />
            <input
              type="date"
              className="border rounded px-3 py-2"
            />
            <button className="bg-orange-500 text-white font-semibold rounded px-4 py-2 hover:bg-orange-600">
              SEARCH
            </button>
          </div>
        </div>
      </section>

      {/* Promo Banners */}
      <section className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-6">
        <img
          src="https://via.placeholder.com/600x200.png?text=Turkish+Airlines+Deal"
          alt="Turkish Airlines"
          className="rounded-lg"
        />
        <img
          src="https://via.placeholder.com/600x200.png?text=Qatar+Airways+Deal"
          alt="Qatar Airways"
          className="rounded-lg"
        />
      </section>

      {/* Offers Section */}
      <section className="max-w-7xl mx-auto px-6 py-10 bg-white shadow rounded-lg">
        <div className="flex items-center gap-6 border-b pb-4 mb-6">
          <h2 className="text-xl font-bold">Offers</h2>
          <button className="text-blue-600 font-medium border-b-2 border-blue-600 pb-1">
            Flight
          </button>
          <button className="text-gray-500 hover:text-blue-600">Hotel</button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Example Card */}
          <div className="border rounded-lg shadow-sm overflow-hidden">
            <img
              src="https://via.placeholder.com/400x200.png?text=Lagos+to+London"
              alt="Offer"
              className="w-full h-32 object-cover"
            />
            <div className="p-4">
              <p className="text-sm text-gray-500">Round Trip</p>
              <h3 className="font-bold text-lg">Lagos → London</h3>
              <p className="text-gray-600">Pay Now:</p>
              <p className="font-bold text-xl">₦1,422,982</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded">
                  PSS
                </span>
                <span className="font-semibold">₦398,434</span>
              </div>
              <button className="mt-4 w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600">
                Book Now
              </button>
            </div>
          </div>

          {/* Duplicate cards for demo */}
          <div className="border rounded-lg shadow-sm overflow-hidden">
            <img
              src="https://via.placeholder.com/400x200.png?text=Abuja+to+Doha"
              alt="Offer"
              className="w-full h-32 object-cover"
            />
            <div className="p-4">
              <p className="text-sm text-gray-500">Round Trip</p>
              <h3 className="font-bold text-lg">Abuja → Doha</h3>
              <p className="text-gray-600">Pay Now:</p>
              <p className="font-bold text-xl">₦2,541,152</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded">
                  PSS
                </span>
                <span className="font-semibold">₦711,522</span>
              </div>
              <button className="mt-4 w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600">
                Book Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Info Strip */}
      <section className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-6 text-center">
        <div className="p-6 bg-white shadow rounded-lg">
          <h3 className="font-bold text-lg mb-2">Holiday Escape</h3>
          <p className="text-sm text-gray-600">
            Experience a new destination at an affordable price
          </p>
        </div>
        <div className="p-6 bg-white shadow rounded-lg">
          <h3 className="font-bold text-lg mb-2">Pay Small Small</h3>
          <p className="text-sm text-gray-600">
            Lockdown the best travel deals and pay in convenient installments
          </p>
        </div>
        <div className="p-6 bg-white shadow rounded-lg">
          <h3 className="font-bold text-lg mb-2">Travel Guide</h3>
          <p className="text-sm text-gray-600">
            Explore and be inspired for your next trip
          </p>
        </div>
      </section>
    </main>
  );
}

export default Hero;

