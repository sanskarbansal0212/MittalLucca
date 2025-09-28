import React from 'react';

const AuthorSection = () => {
  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Tagline */}
            <div className="inline-block">
              <div className="bg-white border border-black rounded-full px-4 py-2">
                <span className="text-sm font-medium text-black">Meet the Author</span>
              </div>
            </div>

            {/* Author Name */}
            <div className="relative">
              <h2 className="text-5xl lg:text-6xl font-bold text-orange-500">
                Leslie.
              </h2>
              <div className="absolute -inset-2 bg-orange-100 rounded-lg opacity-50"></div>
            </div>

            {/* Author Bio */}
            <div className="space-y-4 text-lg">
              <div className="flex items-start space-x-3">
                <span className="text-2xl">🚀</span>
                <p className="text-gray-700">
                  <strong>Leadership Coach + Engineer</strong> who has guided <strong>500+ tech teams</strong> across <strong>03 continents</strong>.
                </p>
              </div>
              
              <div className="flex items-start space-x-3">
                <span className="text-2xl">🎤</span>
                <p className="text-gray-700">
                  <strong>Inspiring keynote speaker</strong>, <strong>trusted by global giants</strong> like Dell and Emerson.
                </p>
              </div>
              
              <div className="flex items-start space-x-3">
                <span className="text-2xl">🤝</span>
                <p className="text-gray-700">
                  <strong>Creator of trust-based leadership models</strong> that make teams thrive.
                </p>
              </div>
              
              <div className="flex items-start space-x-3">
                <span className="text-2xl">📚</span>
                <p className="text-gray-700">
                  <strong>Author who turned her lessons into Luca's fun, animated adventures, helping IT pros learn to lead more humanely.</strong>
                </p>
              </div>
              
              <div className="pt-4">
                <a href="https://lesliemartinich.com" className="text-blue-500 underline hover:text-blue-600 transition-colors">
                  Learn More...
                </a>
              </div>
            </div>
          </div>

          {/* Right Content - Author Photo */}
          <div className="relative">
            <div className="relative">
              {/* Author Photo Frame */}
              <div className="w-80 h-96 bg-orange-200 rounded-2xl border-4 border-orange-300 overflow-hidden shadow-lg">
                {/* Photo Background */}
                <div className="w-full h-full bg-gradient-to-br from-blue-100 to-green-100 relative">
                  {/* Window/Glass doors */}
                  <div className="absolute top-4 left-4 right-4 h-32 bg-blue-200 opacity-60"></div>
                  <div className="absolute top-4 left-4 right-4 h-32 bg-gradient-to-r from-blue-200 to-transparent opacity-40"></div>
                  
                  {/* Interior elements */}
                  <div className="absolute top-8 right-8 w-4 h-4 bg-yellow-300 rounded-full"></div>
                  <div className="absolute bottom-8 right-12 w-8 h-12 bg-gray-600 rounded"></div>
                  
                  {/* Author figure */}
                  <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2">
                    {/* Head */}
                    <div className="w-12 h-12 bg-amber-200 rounded-full relative">
                      <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-amber-300 rounded-full"></div>
                      <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-black rounded-full"></div>
                    </div>
                    
                    {/* Body */}
                    <div className="w-16 h-20 bg-blue-200 relative -mt-1">
                      <div className="absolute top-2 left-1 w-2 h-2 bg-blue-300 rounded"></div>
                    </div>
                    
                    {/* Arms */}
                    <div className="absolute top-4 -left-2 w-4 h-8 bg-amber-200 rounded-full transform rotate-45"></div>
                    <div className="absolute top-4 -right-2 w-4 h-8 bg-amber-200 rounded-full transform -rotate-45"></div>
                    
                    {/* Lanyard */}
                    <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-blue-300"></div>
                    <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-6 h-2 bg-white rounded"></div>
                  </div>
                </div>
              </div>
              
              {/* Decorative Element */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-blue-200 rounded-lg transform rotate-12 opacity-60"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuthorSection;
