import React from "react";

export default function HowItWorks() {
  return (
    <section className="bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-lg font-semibold text-center">How it works</h3>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg p-6 text-center shadow-sm">
            <div className="text-2xl font-bold">1</div>
            <h4 className="mt-3 font-semibold">Search</h4>
            <p className="mt-2 text-sm text-gray-600">Enter destination, dates, and passengers to compare prices.</p>
          </div>
          <div className="bg-white rounded-lg p-6 text-center shadow-sm">
            <div className="text-2xl font-bold">2</div>
            <h4 className="mt-3 font-semibold">Compare</h4>
            <p className="mt-2 text-sm text-gray-600">View options across airlines, hotels and packages.</p>
          </div>
          <div className="bg-white rounded-lg p-6 text-center shadow-sm">
            <div className="text-2xl font-bold">3</div>
            <h4 className="mt-3 font-semibold">Book</h4>
            <p className="mt-2 text-sm text-gray-600">Secure payment and 24/7 support for your travel.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
