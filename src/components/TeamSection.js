import React from 'react';

const TeamSection = () => {
  const teamMembers = [
    {
      name: "Luca",
      description: "Visionary but flawed leader learning balance.",
      character: "👨‍💼",
      color: "bg-blue-100"
    },
    {
      name: "Ray",
      description: "The wise mentor showing the change curve.",
      character: "👨‍🏫",
      color: "bg-green-100"
    },
    {
      name: "Vince",
      description: "The rock-solid architect who challenges authority.",
      character: "👩‍💻",
      color: "bg-red-100"
    },
    {
      name: "Vi",
      description: "The challenger who keeps everyone honest.",
      character: "👩‍🎨",
      color: "bg-purple-100"
    }
  ];

  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <div className="bg-white border border-black rounded-full px-4 py-2">
              <span className="text-sm font-medium text-black">Meet</span>
            </div>
          </div>
          
          <h2 className="text-5xl lg:text-6xl font-bold mb-4">
            <span className="text-black">Luca</span>
            <span className="text-orange-500 mx-4">&</span>
            <span className="text-orange-500">his Crew.</span>
          </h2>
          
          <div className="flex items-center justify-center space-x-2">
            <div className="w-1 h-8 bg-orange-500 rounded-full"></div>
            <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <div className="w-1 h-8 bg-orange-500 rounded-full"></div>
          </div>
        </div>

        {/* Team Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-white border-2 border-dashed border-blue-300 rounded-lg p-6 hover:shadow-lg transition-shadow">
              {/* Character Illustration */}
              <div className="text-center mb-4">
                <div className={`w-20 h-20 ${member.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <span className="text-3xl">{member.character}</span>
                </div>
              </div>
              
              {/* Name */}
              <h3 className="text-xl font-bold text-black text-center mb-2">{member.name}</h3>
              
              {/* Description */}
              <p className="text-sm text-gray-700 text-center">{member.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
