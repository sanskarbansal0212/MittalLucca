import React from 'react';

const ContactSection = () => {
  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8">
          {/* Tagline */}
          <div className="inline-block">
            <div className="bg-white border border-black rounded-full px-4 py-2">
              <span className="text-sm font-medium text-black">Lets Connect</span>
            </div>
          </div>

          {/* Main Heading */}
          <h2 className="text-4xl lg:text-5xl font-bold">
            <span className="text-black">Got a</span>
            <span className="relative inline-block mx-2">
              <span className="text-orange-500">Question</span>
              <div className="absolute -inset-1 bg-orange-200 rounded opacity-50"></div>
            </span>
            <span className="text-black">for Luca's Crew?</span>
          </h2>

          {/* Form */}
          <div className="bg-white rounded-2xl border-2 border-black p-8 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Column - Form Fields */}
              <div className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Company Name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Right Column - Message Area */}
              <div className="space-y-4">
                <p className="text-gray-700 text-sm">
                  Ask away — leadership, Luca, or life on the waves...
                </p>
                <textarea
                  placeholder="Your Question"
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                ></textarea>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center mt-8">
              <div className="flex items-center space-x-3 bg-white border-2 border-black rounded-lg px-6 py-3 hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="w-8 h-8 bg-blue-200 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="font-semibold text-black">Send it my way!</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
