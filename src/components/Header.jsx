
export default function Header() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Navbar */}
      <nav className="flex items-center justify-between bg-white px-6 py-3 shadow">
        {/* Left: Logo */}
        <div className="flex items-center space-x-2">
          <img
            src="https://www.wakanow.com/favicon.ico"
            alt="Logo"
            className="h-8"
          />
          <span className="font-bold text-blue-600">Wakanow</span>
        </div>

        {/* Middle: Links */}
        <div className="hidden md:flex items-center space-x-6 text-sm">
          <a href="#" className="hover:text-blue-600">
            Shop Travel
          </a>
          <a href="#" className="hover:text-blue-600">
            List Your Property
          </a>
          <a href="#" className="hover:text-blue-600">
            Business Travel
          </a>
          <a href="#" className="hover:text-blue-600">
            Manage My Bookings
          </a>
        </div>

        {/* Right: Buttons */}
        <div className="flex items-center space-x-4">
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Login or Create Account
          </button>
          <button className="flex items-center space-x-1">
            <span>My Cart</span>
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.35 2.7a1 1 0 00.9 1.5H19M16 21a1 1 0 11-2 0 1 1 0 012 0zm-6 0a1 1 0 11-2 0 1 1 0 012 0z" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Hero Section with Flight Search */}
      <section
        className="relative bg-cover bg-center h-[500px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        {/* Search Box */}
        <div className="relative z-10 max-w-5xl mx-auto mt-16 bg-white rounded-lg shadow-lg p-6">
          {/* Tabs */}
          <div className="flex justify-around border-b pb-4 mb-4">
            <button className="text-blue-600 font-semibold flex items-center space-x-2 border-b-2 border-blue-600 pb-1">
              <span>✈️</span>
              <span>Flight</span>
            </button>
            <button className="flex items-center space-x-2 hover:text-blue-600">
              <span>🏨</span>
              <span>Stays</span>
            </button>
            <button className="flex items-center space-x-2 hover:text-blue-600">
              <span>🚗</span>
              <span>Rides</span>
            </button>
            <button className="flex items-center space-x-2 hover:text-blue-600">
              <span>🌴</span>
              <span>Holidays</span>
            </button>
            <button className="flex items-center space-x-2 hover:text-blue-600">
              <span>🎒</span>
              <span>Travel Extras</span>
            </button>
          </div>

          {/* Trip Options */}
          <div className="flex items-center space-x-6 mb-6 text-sm">
            <label>
              <input type="radio" name="trip" defaultChecked /> One Way
            </label>
            <label>
              <input type="radio" name="trip" /> Round Trip
            </label>
            <label>
              <input type="radio" name="trip" /> Multi City
            </label>

            <select className="ml-auto border rounded px-2 py-1">
              <option>Economy</option>
              <option>Business</option>
            </select>
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-5 gap-4 mb-6">
            <div>
              <label className="block text-gray-500 text-sm">From</label>
              <input
                type="text"
                placeholder="Select City"
                className="w-full border rounded px-3 py-2 font-bold"
              />
            </div>
            <div>
              <label className="block text-gray-500 text-sm">To</label>
              <input
                type="text"
                placeholder="Select City"
                className="w-full border rounded px-3 py-2 font-bold"
              />
            </div>
            <div>
              <label className="block text-gray-500 text-sm">Departure</label>
              <input type="date" className="w-full border rounded px-3 py-2" />
            </div>
            <div>
              <label className="block text-gray-500 text-sm">Return</label>
              <input type="date" className="w-full border rounded px-3 py-2" />
            </div>
            <div>
              <label className="block text-gray-500 text-sm">Passengers</label>
              <input
                type="number"
                min="1"
                defaultValue="1"
                className="w-full border rounded px-3 py-2"
              />
            </div>
          </div>

          {/* Search Button */}
          <div className="text-center">
            <button className="bg-orange-500 text-white font-bold px-8 py-3 rounded hover:bg-orange-600">
              SEARCH
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
