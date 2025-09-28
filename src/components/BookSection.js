import React from 'react';

const BookSection = () => {
  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8">
          {/* Tagline */}
          <div className="inline-block">
            <div className="bg-white border border-black rounded-full px-4 py-2">
              <span className="text-sm font-medium text-black">The book that inspired the series.</span>
            </div>
          </div>

          {/* Main Heading */}
          <div className="relative">
            <h2 className="text-5xl lg:text-6xl font-bold">
              <span className="text-black">Where</span>
              <span className="text-orange-500 mx-4">Luca's story began</span>
            </h2>
            <div className="flex items-center justify-center space-x-2 mt-4">
              <div className="w-1 h-8 bg-orange-500 rounded-full"></div>
              <div className="w-1 h-8 bg-orange-500 rounded-full"></div>
            </div>
          </div>

          {/* Book Cover */}
          <div className="flex justify-center">
            <div className="relative">
              {/* Book */}
              <div className="w-64 h-80 bg-gradient-to-b from-teal-500 to-red-500 rounded-lg shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
                {/* Book Content */}
                <div className="p-6 h-full flex flex-col justify-between">
                  {/* Top Section - Teal */}
                  <div className="text-white">
                    <h3 className="text-2xl font-bold mb-2">THE CARE AND FEEDING OF</h3>
                    <p className="text-sm opacity-90">HIRING - PERFORMING</p>
                  </div>
                  
                  {/* Bottom Section - Red */}
                  <div className="text-white">
                    <h4 className="text-4xl font-bold mb-4">TEAMS</h4>
                    <p className="text-sm">by Leslie Martinich</p>
                  </div>
                </div>
              </div>
              
              {/* Thumbtack */}
              <div className="absolute -top-2 -left-2 w-4 h-4 bg-gray-600 rounded-full shadow-lg">
                <div className="absolute top-1 left-1 w-2 h-2 bg-gray-400 rounded-full"></div>
              </div>
              
              {/* Paper Airplane */}
              <div className="absolute -top-8 -left-8">
                <svg className="w-8 h-8 text-gray-600 transform rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                <div className="absolute top-2 left-2 w-16 h-0.5 bg-gray-400 transform rotate-45 opacity-60"></div>
                <div className="absolute top-3 left-3 w-12 h-0.5 bg-gray-400 transform rotate-45 opacity-40"></div>
                <div className="absolute top-4 left-4 w-8 h-0.5 bg-gray-400 transform rotate-45 opacity-20"></div>
              </div>
            </div>
          </div>

          {/* Learn More Link */}
          <div className="pt-8">
            <a href="https://lesliemartinich.com/book" className="text-blue-500 underline hover:text-blue-600 transition-colors">
              Learn More...
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookSection;
