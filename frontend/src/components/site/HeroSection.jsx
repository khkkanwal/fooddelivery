import React from "react";
import heroImg from "../../assets/herosection.avif";

function HeroSection() {
  return (
    <div
      className="h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${heroImg})` }}
    >
      <div className="text-center text-white bg-black/40 p-6 rounded-xl">
        <h1 className="text-5xl font-bold mb-4">Delicious Food Delivered</h1>

        <p className="text-lg">Order your favorite meals on just one click</p>
        <button className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition">
          Order Now
        </button>
      </div>
    </div>
  );
}

export default HeroSection;
