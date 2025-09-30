import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import FeaturedDeals from "./components/FeaturedDeals";
import HowItWorks from "./components/HowItWorks";
import Footer from "./components/Footer";
import './App.css';    // your custom styles


export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Header />
      <main>
        <Hero />
        <FeaturedDeals />
        <HowItWorks />
      </main>
      <Footer />
    </div>
  );
}
