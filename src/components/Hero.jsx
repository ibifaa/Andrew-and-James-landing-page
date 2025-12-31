import React from "react";
import hero from "../assets/Hero.png";

function Hero() {
  return (
    <div
      className="relative h-screen bg-center bg-cover w-full z-50"
      style={{ backgroundImage: `url(${hero})` }}
    >
      {/* Overlay */}
      {/* <div className="absolute inset-0 bg-black/40"></div> */}

      {/* Content */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="bg-white max-w-4xl mx-4 p-6 md:p-8 rounded-2xl shadow-xl text-center">
          <h2 className="text-xl md:text-4xl font-bold mb-3">
            Andrew & James Legal
          </h2>
          <p className="text-sm leading-relaxed mb-4">
            We are a trusted legal firm providing professional and reliable legal
            solutions tailored to individuals, startups, and corporate organizations.
          </p>
          <button className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm hover:bg-blue-700">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
