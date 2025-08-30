import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const HeroImage = ({ heroCount, setHeroCount, heroDetail, productImages, totalSlides }) => {
  const nextSlide = () => setHeroCount((prev) => (prev + 1) % totalSlides);
  const prevSlide = () => setHeroCount((prev) => (prev - 1 + totalSlides) % totalSlides);

  return (
    <div className="w-full lg:w-1/2 relative bg-gradient-to-br from-pink-50 to-purple-50">
      <div className="relative h-[400px] sm:h-[500px] md:h-[600px] lg:h-full">
        {productImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-700 ease-out ${
              index === heroCount ? "opacity-100 scale-100" : "opacity-0 scale-105"
            }`}
          >
            <img
              src={image}
              alt={`Soap product ${index + 1}`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
          </div>
        ))}

        {/* Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white/80 backdrop-blur-sm border border-white/50 rounded-full flex items-center justify-center text-gray-700 hover:bg-white transition hover:scale-110 shadow-md"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white/80 backdrop-blur-sm border border-white/50 rounded-full flex items-center justify-center text-gray-700 hover:bg-white transition hover:scale-110 shadow-md"
        >
          <ChevronRight size={20} />
        </button>

        {/* Overlay Info */}
        <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-md rounded-2xl p-4 sm:p-6 border border-white/50 shadow-xl max-w-xs w-[90%] sm:w-auto">
          <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-1 sm:mb-2">
            {heroDetail[heroCount]?.productName || "Premium Soap"}
          </h3>
          <p className="text-gray-600 text-xs sm:text-sm mb-3">
            {heroDetail[heroCount]?.text2?.substring(0, 60) || "Natural ingredients for healthy skin"}...
          </p>
          <div className="flex items-center justify-between">
            <span className="text-lg sm:text-2xl font-bold text-teal-600">
              {heroDetail[heroCount]?.price || "$14.99"}
            </span>
            <button className="ml-2 px-3 py-1 sm:px-4 sm:py-2 bg-teal-500 hover:bg-teal-600 text-white font-medium rounded-md text-sm sm:text-base">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroImage;
