import React from "react";

export default function DealCard({ deal }) {
  return (
    <article className="bg-white rounded-lg shadow-sm overflow-hidden">
      <img src={deal.img} alt={deal.title} className="w-full h-40 object-cover" />
      <div className="p-4">
        <h3 className="font-semibold">{deal.title}</h3>
        <p className="mt-2 text-indigo-600 font-bold">{deal.price}</p>
        <div className="mt-4 flex items-center justify-between">
          <a href="#" className="text-sm text-gray-700 hover:underline">View</a>
          <button className="px-3 py-1 bg-indigo-600 text-white rounded-md text-sm">Book</button>
        </div>
      </div>
    </article>
  );
}
