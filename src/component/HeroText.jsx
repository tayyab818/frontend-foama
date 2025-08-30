import React from "react";

const HeroText = ({ heroCount, heroDetail, setHeroCount, totalSlides }) => {
  const text = heroDetail[heroCount]?.text1 || "Choose Your Perfect Soap ";
  const [line1, line2, line3] = text.split(" ").reduce((acc, word, i) => {
    if (i < 2) acc[0] += word + " ";
    else if (i < 4) acc[1] += word + " ";
    else acc[2] += word + " ";
    return acc;
  }, ["", "", ""]);

  return (
    <div className="w-full lg:w-1/2 bg-gradient-to-br from-gray-900 via-gray-800 to-teal-900 flex items-center justify-center relative py-16 sm:py-20 px-6 lg:px-12 overflow-hidden">
      {/* Decorative Background Dots */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle at 25px 25px, white 2px, transparent 0)`,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Text Content */}
      <div className="relative z-10 text-center max-w-2xl">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-lobster text-white leading-snug mb-6">
          <span className="block text-teal-400 drop-shadow mb-1">{line1.trim()}</span>
          <span className="block text-white drop-shadow mb-1">{line2.trim()}</span>
          <span className="block text-white drop-shadow">{line3.trim()}</span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-gray-300 font-light mb-6">
          Pure ingredients. Captivating fragrance. Limited-time sale.
        </p>

        <button className="mt-4 px-6 py-3 text-sm md:text-base bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
          🛍️ Shop Collection
        </button>
      </div>

      {/* Slide Dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
        {[...Array(totalSlides)].map((_, index) => (
          <button
            key={index}
            onClick={() => setHeroCount(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === heroCount
                ? "bg-teal-400 scale-125 shadow-lg"
                : "bg-white/40 hover:bg-white/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroText;
