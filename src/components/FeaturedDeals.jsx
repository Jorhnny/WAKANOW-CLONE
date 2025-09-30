import React from "react";
import DealCard from "./DealCard";

const sampleDeals = [
  { id: 1, title: "Lagos ↔ Dubai", price: "₦220,000"},
  { id: 2, title: "Abuja ↔ London", price: "₦450,000"},
  { id: 3, title: "Lagos ↔ Johannesburg", price: "₦160,000"},
  { id: 4, title: "Abuja ↔ Accra", price: "₦85,000" }
];

export default function FeaturedDeals() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Featured Deals</h2>
        <a href="#" className="text-sm text-indigo-600">See all deals</a>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {sampleDeals.map(d => <DealCard key={d.id} deal={d} />)}
      </div>
    </section>
  );
}
