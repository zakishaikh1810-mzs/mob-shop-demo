import React from "react";

const Brands = () => {
  const brands = [
    { name: "Apple", logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" },
    { name: "Samsung", logo: "https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg" },
    { name: "OnePlus", logo: "https://www.vectorlogo.zone/logos/oneplus/oneplus-icon.svg" },
    { name: "Dell", logo: "https://upload.wikimedia.org/wikipedia/commons/4/48/Dell_Logo.svg" },
    { name: "Lenovo", logo: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Lenovo_logo.svg" },
    { name: "HP", logo: "https://upload.wikimedia.org/wikipedia/commons/2/29/HP_New_Logo_2016.svg" },
    { name: "Realme", logo: "https://upload.wikimedia.org/wikipedia/commons/4/4f/Realme_logo.svg" },
    { name: "Xiaomi", logo: "https://upload.wikimedia.org/wikipedia/commons/2/29/Xiaomi_logo.svg" },
    { name: "Asus", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2e/ASUS_Logo.svg" },
    { name: "Acer", logo: "https://upload.wikimedia.org/wikipedia/commons/7/7a/Acer_Logo.svg" },
  ];

  return (
    <section className="py-12 bg-white border-b">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
          Top Brands We Deal In
        </h2>

        {/* Infinite Scroll Marquee - Faster + Bigger Logos */}
        <div className="overflow-hidden">
          <div className="flex animate-marquee-fast whitespace-nowrap gap-20 py-4">
            {brands.concat(brands).map((brand, index) => (
              <div 
                key={index} 
                className="flex items-center justify-center min-w-[180px] hover:scale-110 transition-transform duration-300"
              >
                <img 
                  src={brand.logo} 
                  alt={brand.name} 
                  className="h-16 object-contain"   // Increased size
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Brands;