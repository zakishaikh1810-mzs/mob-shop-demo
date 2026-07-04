import React from "react";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

const Team = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Rahul Sharma",
      role: "Founder & Mobile Expert",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop&crop=face",
      number: "+91 98765 43210",
      whatsapp: "https://wa.me/919876543210",
      bio: "15+ years experience in premium smartphone sales & repair",
    },
    {
      id: 2,
      name: "Priya Malhotra",
      role: "Senior Technician",
      photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=600&fit=crop&crop=face",
      number: "+91 87654 32109",
      whatsapp: "https://wa.me/918765432109",
      bio: "Expert in iPhone & Samsung specialized repairs",
    },
    {
      id: 3,
      name: "Arjun Verma",
      role: "Sales & Customer Care",
      photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&h=600&fit=crop&crop=face",
      number: "+91 76543 21098",
      whatsapp: "https://wa.me/917654321098",
      bio: "Passionate about helping customers find the perfect device",
    },
  ];

  return (
    <section id="team" className="py-20 bg-white">
      
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-5 py-2 bg-violet-100 text-violet-700 rounded-full text-sm font-semibold mb-4">
            OUR EXPERTS
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900">
            Meet Our Team
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Dedicated professionals with years of experience in mobile phones,
            repairs, and customer satisfaction.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-violet-200"
            >
              {/* Photo */}
              <div className="relative h-80 overflow-hidden">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                
                {/* Role Badge */}
                <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-1 rounded-full text-sm font-semibold text-violet-700">
                  {member.role}
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900">{member.name}</h3>
                <p className="text-gray-600 mt-3 leading-relaxed text-[15px]">
                  {member.bio}
                </p>

                {/* Contact Info */}
                <div className="mt-8 flex flex-col gap-3">
                  <a
                    href={`tel:${member.number}`}
                    className="flex items-center gap-3 text-gray-700 hover:text-violet-700 transition-colors group/contact"
                  >
                    <div className="w-10 h-10 rounded-2xl bg-violet-100 flex items-center justify-center text-violet-600 group-hover/contact:bg-violet-200 transition-colors">
                      <FaPhoneAlt />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Call Now</p>
                      <p className="font-semibold">{member.number}</p>
                    </div>
                  </a>

                  <a
                    href={member.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-gray-700 hover:text-green-600 transition-colors group/contact"
                  >
                    <div className="w-10 h-10 rounded-2xl bg-green-100 flex items-center justify-center text-green-600 group-hover/contact:bg-green-200 transition-colors">
                      <FaWhatsapp size={22} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Message on WhatsApp</p>
                      <p className="font-semibold">Chat Instantly</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 text-sm text-gray-500">
          Trusted by thousands • 100% Genuine Service
        </div>
      </div>
    </section>
  );
};

export default Team;