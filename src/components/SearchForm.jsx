import React from "react";

export default function SearchForm() {
  return (
    <form className="bg-white p-4 rounded-lg shadow-md max-w-4xl mx-auto border">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <div className="col-span-1 md:col-span-2">
          <label className="sr-only">Where</label>
          <div className="flex items-center gap-2 border rounded-md p-2">
            <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none"><path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <input className="w-full outline-none" placeholder="Where are you going? (city or airport)" />
          </div>
        </div>

        <div>
          <label className="sr-only">Dates</label>
          <div className="flex items-center gap-2 border rounded-md p-2">
            <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/><path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
            <input className="w-full outline-none" placeholder="Depart - Return" />
          </div>
        </div>

        <div>
          <label className="sr-only">Passengers</label>
          <div className="flex items-center gap-2 border rounded-md p-2">
            <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none"><path d="M16 11c1.657 0 3-1.567 3-3.5S17.657 4 16 4s-3 1.567-3 3.5S14.343 11 16 11zM8 11c1.657 0 3-1.567 3-3.5S9.657 4 8 4 5 5.567 5 7.5 6.343 11 8 11zM2 20a6 6 0 0 1 12 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <select className="w-full bg-transparent outline-none">
              <option>1 passenger, Economy</option>
              <option>2 passengers, Economy</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-3 text-right">
        <button type="submit" className="px-6 py-2 bg-indigo-600 text-white rounded-md">Search</button>
      </div>
    </form>
  );
}
