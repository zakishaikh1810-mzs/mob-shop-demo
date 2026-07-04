import React, { useState } from "react";
import {
  FaArrowRight,
  FaWhatsapp,
  FaPhoneAlt,
  FaStar,
} from "react-icons/fa";

const Hero = () => {
  const [isActive, setIsActive] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-gradient-to-b from-violet-50 via-white to-white"
    >
      {/* Background Glows */}
      <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-violet-300/40 blur-[140px]" />
      <div className="absolute top-10 right-0 w-[500px] h-[500px] rounded-full bg-fuchsia-300/30 blur-[160px]" />

      {/* Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:60px_60px] opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-20 lg:py-24 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* LEFT CONTENT */}
        <div>
          <span className="inline-flex items-center bg-violet-100 text-violet-700 px-5 py-2 rounded-full font-semibold text-sm">
            ⭐ Trusted Mobile Store
          </span>

          <h1 className="mt-8 text-4xl md:text-5xl lg:text-7xl font-black leading-tight text-gray-900">
            Buy.
            <br />
            Sell.
            <br />
            Repair.
            <br />
            <span className="text-violet-700">Smartphones</span>
          </h1>

          <p className="mt-8 text-base md:text-lg leading-8 text-gray-600 max-w-xl">
            Discover premium smartphones, original accessories, exchange offers
            and expert mobile repairing — all at the best prices with trusted
            customer service.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            <a
              href="#phones"
              className="group bg-violet-700 hover:bg-violet-800 text-white px-7 py-4 rounded-full flex items-center gap-3 font-semibold transition-all active:scale-95"
            >
              Explore Phones
              <FaArrowRight className="group-hover:translate-x-1 transition" />
            </a>

            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-violet-700 text-violet-700 hover:bg-violet-700 hover:text-white px-7 py-4 rounded-full flex items-center gap-3 font-semibold transition-all active:scale-95"
            >
              <FaWhatsapp />
              WhatsApp
            </a>
          </div>

          <div className="grid grid-cols-3 gap-8 mt-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-violet-700">10K+</h2>
              <p className="mt-2 text-sm text-gray-600">Happy Customers</p>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-violet-700">4.9★</h2>
              <p className="mt-2 text-sm text-gray-600">Google Rating</p>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-violet-700">15+</h2>
              <p className="mt-2 text-sm text-gray-600">Brands</p>
            </div>
          </div>
        </div>

        {/* RIGHT - RESPONSIVE 3D FLOWER BLOOM */}
        <div
          className="relative flex items-center justify-center min-h-[520px] md:min-h-[620px] lg:min-h-[700px] cursor-pointer mx-auto max-w-[380px] lg:max-w-none"
          style={{ perspective: "1100px" }}
          onClick={() => setIsActive(!isActive)}
        >
          {/* Background Glow */}
          <div
            className={`absolute w-96 h-96 md:w-[460px] md:h-[460px] lg:w-[520px] lg:h-[520px] rounded-full bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 blur-[100px] md:blur-[120px] transition-all duration-700 ${
              isActive ? "scale-125 opacity-80" : "scale-100 opacity-50"
            }`}
          />

          {/* Samsung - Left Phone */}
          <img
            src="https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800"
            alt="Samsung"
            className={`absolute left-2 md:left-0 top-16 md:top-20 w-36 md:w-44 lg:w-48 rounded-3xl shadow-2xl transition-all duration-700 ease-out z-20`}
            style={{
              transform: isActive
                ? "translateX(-48px) translateY(-42px) rotate(-20deg) translateZ(35px)"
                : "rotate(-15deg)",
              transition: "all 750ms cubic-bezier(0.25, 0.1, 0.25, 1)",
            }}
          />

          {/* Main Center Phone */}
          <img
            src="https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=900"
            alt="iPhone"
            className={`relative z-10 w-[260px] md:w-[300px] lg:w-[330px] rounded-[38px] shadow-[0_30px_70px_rgba(0,0,0,0.25)] transition-all duration-700`}
            style={{
              transform: isActive
                ? "scale(1.06) translateY(-16px) translateZ(-30px) rotateX(5deg)"
                : "translateZ(0)",
              transition: "all 700ms cubic-bezier(0.23, 1, 0.32, 1)",
            }}
            onClick={(e) => {
              e.stopPropagation();
              setIsActive(!isActive);
            }}
          />

          {/* OnePlus - Right Phone */}
          <img
            src="https://images.unsplash.com/photo-1580910051074-3eb694886505?w=800"
            alt="OnePlus"
            className={`absolute right-2 md:right-0 bottom-16 md:bottom-20 w-36 md:w-44 lg:w-48 rounded-3xl shadow-2xl transition-all duration-700 ease-out z-20`}
            style={{
              transform: isActive
                ? "translateX(46px) translateY(40px) rotate(20deg) translateZ(35px)"
                : "rotate(15deg)",
              transition: "all 750ms cubic-bezier(0.25, 0.1, 0.25, 1)",
            }}
          />

          {/* Offer Card */}
          <div
            className={`absolute top-4 md:top-8 left-1 md:left-0 z-30 w-52 md:w-60 lg:w-64 rounded-3xl border border-white/60 bg-white/90 backdrop-blur-2xl shadow-2xl p-4 md:p-6 transition-all duration-700`}
            style={{
              transform: isActive
                ? "translateX(-55px) translateY(-58px) rotate(-5deg) translateZ(45px)"
                : "translateZ(0)",
              transition: "all 720ms cubic-bezier(0.23, 1, 0.32, 1)",
            }}
          >
            <span className="text-[10px] md:text-xs uppercase tracking-[2px] font-bold text-violet-700">
              Limited Time
            </span>
            <h2 className="mt-2 md:mt-3 text-2xl md:text-4xl font-black text-gray-900">₹5,000 OFF</h2>
            <p className="mt-2 text-xs md:text-sm text-gray-500 leading-tight">
              Exchange old phone &amp; get instant discount
            </p>
          </div>

          {/* Google Review Card */}
          <div
            className={`absolute bottom-4 md:bottom-8 right-1 md:right-0 z-30 w-52 md:w-60 lg:w-64 rounded-3xl border border-white/60 bg-white/90 backdrop-blur-2xl shadow-2xl p-4 md:p-6 transition-all duration-700`}
            style={{
              transform: isActive
                ? "translateX(52px) translateY(55px) rotate(5deg) translateZ(42px)"
                : "translateZ(0)",
              transition: "all 740ms cubic-bezier(0.23, 1, 0.32, 1)",
            }}
          >
            <div className="flex gap-1 text-yellow-400 text-base md:text-lg">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
            <h3 className="mt-3 text-base md:text-xl font-bold text-gray-900">4.9 Rating</h3>
            <p className="mt-1 text-xs md:text-sm text-gray-500">10,000+ happy customers</p>
          </div>

          {/* Call Button */}
          <a
            href="tel:+919999999999"
            className={`absolute top-1/2 -right-1 md:-right-4 z-40 flex h-12 w-12 md:h-16 md:w-16 items-center justify-center rounded-full bg-violet-700 text-white shadow-[0_20px_50px_rgba(124,58,237,0.5)] transition-all duration-700 hover:bg-violet-800 active:scale-95`}
            style={{
              transform: isActive
                ? "translateX(38px) translateY(-28px) rotate(12deg) translateZ(55px) scale(1.12)"
                : "translateZ(0)",
              transition: "all 680ms cubic-bezier(0.23, 1, 0.32, 1)",
            }}
          >
            <FaPhoneAlt size={20} />
          </a>

          {/* Badges */}
          <div
            className={`absolute right-8 md:right-14 top-16 md:top-24 z-30 rounded-full bg-white px-4 py-2.5 shadow-xl text-xs font-bold text-violet-700 transition-all duration-700`}
            style={{
              transform: isActive ? "translateZ(35px) scale(1.05)" : "translateZ(0)",
            }}
          >
            🚚 Free Delivery
          </div>

          <div
            className={`absolute left-8 md:left-14 bottom-24 md:bottom-36 z-30 rounded-full bg-violet-700 px-5 py-2.5 shadow-xl text-xs font-semibold text-white transition-all duration-700`}
            style={{
              transform: isActive ? "translateZ(32px) scale(1.05)" : "translateZ(0)",
            }}
          >
            ✔ 1 Year Warranty
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;