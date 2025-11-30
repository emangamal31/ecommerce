import React from 'react';
import {  FaArrowRight } from 'react-icons/fa'; 


function Header() {
    const handleShopNow = () => {
    document.querySelector('#all-products')?.scrollIntoView({ behavior: 'smooth' });
  };
  return(
    <section className="relative bg-gradient-to-r from-blue-600 to-purple-700 text-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 flex flex-col lg:flex-row items-start lg:items-center justify-start space-y-6 lg:space-y-0 lg:space-x-8">
          <div className="w-full lg:w-1/2 space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight text-left">
              Browse Our Full Collection of Trendy Clothes
            </h1>
            <p className="text-xl text-blue-100 text-left">
              Discover all products from top brands. Quality fashion for men, women, kids, and more—all in one place.
            </p>
            <button
              onClick={handleShopNow}
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 flex items-center gap-2 w-fit"
            >
              Explore All Products <FaArrowRight />
            </button>
          </div>
          <div className="w-full lg:w-1/2">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500&h=400&fit=crop&crop=entropy" 
              alt="Fashion collection showcasing all products for men, women, and kids"
              className="w-full rounded-lg shadow-lg"
              loading="lazy"
              onError={(e) => handleImageError(e, { width: 500, height: 400 })}
            />
          </div>
        </div>
        <div className="absolute top-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-10 left-10 w-24 h-24 bg-white/5 rounded-full blur-xl"></div>
      </section>
  )
}
export default Header;
