import React from 'react';

const EpisodeSection = () => {
  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <div className="bg-white border border-black rounded-full px-4 py-2">
              <span className="text-sm font-medium text-black">About the Series</span>
            </div>
          </div>
          
          <h2 className="text-5xl lg:text-6xl font-bold mb-4">
            <span className="text-black">Luca's</span>
            <span className="text-orange-500 mx-4">→</span>
            <span className="text-orange-500">Leadership Minutes.</span>
          </h2>
        </div>

        {/* Video Player Section */}
        <div className="bg-white rounded-2xl border-2 border-black overflow-hidden shadow-lg">
          {/* Video Thumbnail */}
          <div className="relative bg-gradient-to-br from-blue-200 via-green-200 to-yellow-200 h-96">
            {/* Beach Scene Background */}
            <div className="absolute inset-0">
              {/* Sky */}
              <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-blue-300 to-blue-200">
                <div className="absolute top-4 left-8 w-16 h-8 bg-white rounded-full opacity-80"></div>
                <div className="absolute top-6 left-20 w-12 h-6 bg-white rounded-full opacity-60"></div>
                <div className="absolute top-2 left-32 w-20 h-10 bg-white rounded-full opacity-70"></div>
              </div>
              
              {/* Ocean */}
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-blue-500 to-blue-400">
                <div className="absolute bottom-0 left-0 right-0 h-8 bg-blue-600 opacity-60"></div>
                <div className="absolute bottom-2 left-0 right-0 h-4 bg-blue-700 opacity-40"></div>
              </div>
              
              {/* Beach */}
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-yellow-300 to-yellow-200"></div>
              
              {/* Palm Trees */}
              <div className="absolute bottom-16 right-8">
                <div className="w-2 h-16 bg-yellow-600"></div>
                <div className="absolute -top-4 -left-2 w-8 h-8 bg-green-500 rounded-full transform rotate-45"></div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full transform rotate-12"></div>
              </div>
              
              {/* Character */}
              <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2">
                <div className="w-12 h-12 bg-amber-200 rounded-full relative">
                  <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-amber-300 rounded-full"></div>
                </div>
                <div className="w-8 h-12 bg-black relative -mt-1">
                  <div className="absolute top-1 left-1 w-1 h-1 bg-blue-300 rounded"></div>
                </div>
                <div className="w-16 h-3 bg-orange-400 rounded-lg relative -mt-1">
                  <div className="absolute top-0 left-1 right-1 h-1 bg-yellow-300 rounded"></div>
                </div>
              </div>
              
              {/* Sailboat */}
              <div className="absolute top-20 right-16">
                <div className="w-8 h-4 bg-white rounded"></div>
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-1 h-6 bg-yellow-600"></div>
              </div>
            </div>
            
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer">
                <svg className="w-8 h-8 text-black ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
            </div>
          </div>
          
          {/* Video Info */}
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-black">Episode 01</h3>
                <p className="text-gray-600">Leadership Fundamentals</p>
              </div>
              <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors">
                Watch Episode → 01 Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EpisodeSection;
