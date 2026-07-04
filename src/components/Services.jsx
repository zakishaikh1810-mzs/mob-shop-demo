import React from "react";
import { 
  FaMobileAlt, 
  FaPhone, 
  FaTools, 
  FaExchangeAlt 
} from "react-icons/fa";

const Services = () => {
  const services = [
    {
      icon: <FaMobileAlt className="text-4xl text-violet-600" />,
      title: "Used Phones",
      desc: "Best quality used phones at unbeatable prices.",
      linkText: "Shop Now",
      link: "#used-phones",
    },
    {
      icon: <FaPhone className="text-4xl text-violet-600" />,
      title: "New Phones",
      desc: "Latest smartphones from top brands.",
      linkText: "Shop Now",
      link: "#new-phones",
    },
    {
      icon: <FaTools className="text-4xl text-violet-600" />,
      title: "Mobile Repair",
      desc: "Quick and reliable repair services.",
      linkText: "Know More",
      link: "#repair",
    },
    {
      icon: <FaExchangeAlt className="text-4xl text-violet-600" />,
      title: "Exchange Offers",
      desc: "Exchange your old phone for the best price.",
      linkText: "Know More",
      link: "#exchange",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900">Our Services</h2>
          <p className="mt-3 text-gray-600 text-lg">
            Everything you need for your mobile under one roof
          </p>
        </div>

        {/* Services Grid - 2 on Mobile, 4 on Large Screens */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white border border-gray-200 rounded-3xl p-6 md:p-8 hover:shadow-xl hover:border-violet-200 transition-all duration-300 flex flex-col hover:-translate-y-1 h-full"
            >
              {/* Icon */}
              <div className="mb-5 transition-transform group-hover:scale-110 duration-300">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-3">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm md:text-base flex-1 leading-relaxed">
                {service.desc}
              </p>

              {/* Button */}
              <a
                href={service.link}
                className="mt-6 inline-flex items-center text-violet-600 font-medium text-sm md:text-base group-hover:text-violet-700 transition-colors"
              >
                {service.linkText} →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
