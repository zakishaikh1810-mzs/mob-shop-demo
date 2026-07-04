import React, { useState } from "react";
import { FaSearch, FaWhatsapp, FaPhoneAlt, FaStar } from "react-icons/fa";
import { products } from "../data/products";

const Products = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [priceRange, setPriceRange] = useState("All");

  const phoneNumber = "9923905093";

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchesBrand = selectedBrand === "All" || p.brand === selectedBrand;
    const matchesPrice =
      priceRange === "All" ||
      (priceRange === "Below 30k" && p.price < 30000) ||
      (priceRange === "30k-50k" && p.price >= 30000 && p.price <= 50000) ||
      (priceRange === "Above 50k" && p.price > 50000);

    return matchesSearch && matchesCategory && matchesBrand && matchesPrice;
  });

  return (
    <section id="products" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900">Second Hand Phones & Laptops</h2>
          <p className="mt-3 text-gray-600">Quality Tested • 1 Year Warranty • Best Prices</p>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-3xl shadow mb-12">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search phones or laptops..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-violet-500"
              />
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-6 py-4 border border-gray-300 rounded-2xl"
            >
              <option value="All">All Categories</option>
              <option value="phone">Phones</option>
              <option value="laptop">Laptops</option>
            </select>

            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="px-6 py-4 border border-gray-300 rounded-2xl"
            >
              <option value="All">All Brands</option>
              <option value="Apple">Apple</option>
              <option value="Samsung">Samsung</option>
              <option value="OnePlus">OnePlus</option>
              <option value="Dell">Dell</option>
              <option value="Lenovo">Lenovo</option>
              <option value="HP">HP</option>
            </select>

            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="px-6 py-4 border border-gray-300 rounded-2xl"
            >
              <option value="All">All Prices</option>
              <option value="Below 30k">Below ₹30k</option>
              <option value="30k-50k">₹30k - ₹50k</option>
              <option value="Above 50k">Above ₹50k</option>
            </select>
          </div>
        </div>

        {/* Row 1 - Premium Picks */}
        <div className="mb-12">
          <h3 className="text-xl font-semibold mb-5 px-1">Premium Picks</h3>
          <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide flex-nowrap">
            {filteredProducts.slice(0, 4).map((item) => (
              <div key={item.id} className="bg-white rounded-3xl overflow-hidden shadow min-w-[280px] flex-shrink-0 snap-start">
                <div className="relative">
                  <img src={item.image} alt={item.name} className="w-full h-56 object-cover" />
                  <div className="absolute top-4 left-4 bg-green-600 text-white text-xs px-3 py-1 rounded-full font-medium">
                    {item.condition}
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="font-semibold text-lg">{item.name}</h4>
                  <p className="text-violet-600">{item.brand}</p>
                  <div className="flex items-center gap-1 mt-1 text-amber-500">
                    <FaStar /> {item.rating}
                  </div>
                  <div className="mt-4">
                    <span className="text-2xl font-bold">₹{item.price.toLocaleString()}</span>
                    <span className="text-gray-500 line-through ml-2">₹{item.originalPrice.toLocaleString()}</span>
                  </div>
                  <div className="mt-6 flex gap-3">
                    <a href={`https://wa.me/91${phoneNumber}`} target="_blank" rel="noopener noreferrer" className="flex-1 bg-green-600 text-white py-3 rounded-2xl text-center font-medium">WhatsApp</a>
                    <a href={`tel:${phoneNumber}`} className="flex-1 bg-violet-600 text-white py-3 rounded-2xl text-center font-medium">Call Now</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 - More Great Deals */}
        {filteredProducts.length > 4 && (
          <div>
            <h3 className="text-xl font-semibold mb-5 px-1">More Great Deals</h3>
            <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide flex-nowrap">
              {filteredProducts.slice(4).map((item) => (
                <div key={item.id} className="bg-white rounded-3xl overflow-hidden shadow min-w-[280px] flex-shrink-0 snap-start">
                  <div className="relative">
                    <img src={item.image} alt={item.name} className="w-full h-56 object-cover" />
                    <div className="absolute top-4 left-4 bg-green-600 text-white text-xs px-3 py-1 rounded-full font-medium">
                      {item.condition}
                    </div>
                  </div>
                  <div className="p-5">
                    <h4 className="font-semibold text-lg">{item.name}</h4>
                    <p className="text-violet-600">{item.brand}</p>
                    <div className="flex items-center gap-1 mt-1 text-amber-500">
                      <FaStar /> {item.rating}
                    </div>
                    <div className="mt-4">
                      <span className="text-2xl font-bold">₹{item.price.toLocaleString()}</span>
                      <span className="text-gray-500 line-through ml-2">₹{item.originalPrice.toLocaleString()}</span>
                    </div>
                    <div className="mt-6 flex gap-3">
                      <a href={`https://wa.me/91${phoneNumber}`} target="_blank" rel="noopener noreferrer" className="flex-1 bg-green-600 text-white py-3 rounded-2xl text-center font-medium">WhatsApp</a>
                      <a href={`tel:${phoneNumber}`} className="flex-1 bg-violet-600 text-white py-3 rounded-2xl text-center font-medium">Call Now</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-gray-500">No products found matching your search.</p>
            {/* <p className="text-gray-400 mt-2">Try changing the filters</p> */}
          </div>
        )}
      </div>
    </section>
  );
};

export default Products;