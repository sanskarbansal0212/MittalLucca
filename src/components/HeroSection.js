import React from 'react';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-gray-100 flex items-center">
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Tagline */}
            <div className="inline-block">
              <div className="bg-white border border-black rounded-full px-4 py-2">
                <span className="text-sm font-medium text-black">The Leader Among Leaders</span>
              </div>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                <span className="text-black">Ride the</span>
                <br />
                <span className="text-orange-500">Wave of</span>
                <br />
                <span className="text-orange-500">Leadership</span>
                <br />
                <span className="text-black">with</span>
                <span className="relative inline-block ml-4">
                  <span className="text-black">Luca.</span>
                  <div className="absolute -inset-2 bg-blue-200 rounded-full opacity-30"></div>
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <p className="text-xl text-gray-700 max-w-lg">
              A fun animated series for IT pros who want to lead with skill (and stoke).
            </p>

            {/* CTA Button */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3 bg-white border-2 border-black rounded-lg px-6 py-3 hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="w-8 h-8 bg-blue-200 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
                <span className="font-semibold text-black">Watch the Series</span>
              </div>
            </div>

            {/* Scroll Indicator */}
            <div className="flex flex-col items-center space-y-2 pt-8">
              <span className="text-sm text-gray-600">Scroll</span>
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>

          {/* Right Content - Surfing Character */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              {/* Surfing Character Illustration */}
              <div className="w-80 h-80 relative">
                {/* Character */}
                <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2">
                  {/* Head */}
                  <div className="w-16 h-16 bg-amber-200 rounded-full relative">
                    <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-amber-300 rounded-full"></div>
                    <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-black rounded-full"></div>
                    <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-black rounded-full"></div>
                  </div>
                  
                  {/* Body */}
                  <div className="w-12 h-20 bg-black relative -mt-2">
                    <div className="absolute top-2 left-1 w-2 h-2 bg-blue-300 rounded"></div>
                    <div className="absolute top-4 left-1 w-2 h-2 bg-blue-300 rounded"></div>
                  </div>
                  
                  {/* Arms */}
                  <div className="absolute top-4 -left-2 w-6 h-2 bg-amber-200 rounded-full transform rotate-45"></div>
                  <div className="absolute top-4 -right-2 w-6 h-2 bg-amber-200 rounded-full transform -rotate-45"></div>
                </div>

                {/* Surfboard */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-orange-400 rounded-lg">
                  <div className="absolute top-1 left-1 right-1 h-1 bg-yellow-300 rounded"></div>
                </div>

                {/* Waves */}
                <div className="absolute bottom-0 left-0 right-0 h-16">
                  <svg viewBox="0 0 320 64" className="w-full h-full">
                    <path d="M0,32 Q80,16 160,32 T320,32 L320,64 L0,64 Z" fill="#3b82f6" opacity="0.3"/>
                    <path d="M0,40 Q80,24 160,40 T320,40 L320,64 L0,64 Z" fill="#60a5fa" opacity="0.5"/>
                    <path d="M0,48 Q80,32 160,48 T320,48 L320,64 L0,64 Z" fill="#93c5fd" opacity="0.7"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
