import React from "react";

// export default function Footer() {
//   return (
//     <footer className="bg-white border-t mt-12">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//           <div>
//             <h5 className="font-semibold">WakaTravel</h5>
//             <p className="mt-2 text-sm text-gray-600">Book flights, hotels & holidays with confidence.</p>
//           </div>
//           <div>
//             <h6 className="font-semibold">Explore</h6>
//             <ul className="mt-2 text-sm text-gray-600 space-y-1">
//               <li><a href="#">Flights</a></li>
//               <li><a href="#">Hotels</a></li>
//               <li><a href="#">Packages</a></li>
//               <li><a href="#">Visa</a></li>
//             </ul>
//           </div>
//           <div>
//             <h6 className="font-semibold">Support</h6>
//             <ul className="mt-2 text-sm text-gray-600 space-y-1">
//               <li><a href="#">Help Center</a></li>
//               <li><a href="#">Contact Us</a></li>
//               <li><a href="#">Terms</a></li>
//             </ul>
//           </div>
//           <div>
//             <h6 className="font-semibold">Contact</h6>
//             <p className="mt-2 text-sm text-gray-600">support@wakatravel.example</p>
//             <p className="text-sm text-gray-600 mt-1">+234 800 000 0000</p>
//           </div>
//         </div>

//         <div className="mt-8 text-center text-sm text-gray-500">© {new Date().getFullYear()} WakaTravel. All rights reserved.</div>
//       </div>
//     </footer>
//   );
// }
function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-10">
        {/* Logo + About */}
        <div>
          <h2 className="text-2xl font-bold text-blue-600">Wakanow</h2>
          <p className="mt-4 text-sm leading-relaxed">
            Wakanow is Africa’s leading travel platform providing 
            flights, hotels, visa assistance, and holiday packages. 
            Explore the world with convenience and affordability.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-blue-600">Flights</a></li>
            <li><a href="#" className="hover:text-blue-600">Hotels</a></li>
            <li><a href="#" className="hover:text-blue-600">Holidays</a></li>
            <li><a href="#" className="hover:text-blue-600">Car Hire</a></li>
            <li><a href="#" className="hover:text-blue-600">Travel Extras</a></li>
          </ul>
        </div>

        {/* Help & Support */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-4">Help & Support</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-blue-600">Contact Us</a></li>
            <li><a href="#" className="hover:text-blue-600">FAQ</a></li>
            <li><a href="#" className="hover:text-blue-600">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-blue-600">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-blue-600">Manage My Booking</a></li>
          </ul>
        </div>

        {/* Follow Us */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-blue-600">
              <i className="fab fa-facebook text-xl"></i>
            </a>
            <a href="#" className="hover:text-blue-600">
              <i className="fab fa-twitter text-xl"></i>
            </a>
            <a href="#" className="hover:text-blue-600">
              <i className="fab fa-instagram text-xl"></i>
            </a>
            <a href="#" className="hover:text-blue-600">
              <i className="fab fa-linkedin text-xl"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 py-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Wakanow. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
