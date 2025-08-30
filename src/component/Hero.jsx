import React from "react";
import HeroText from "./HeroText";
import HeroImage from "./HeroImages";
import ProgressBar from "./ProgressBar";

const Hero = ({ heroCount, setHeroCount, heroDetail }) => {
  const totalSlides = heroDetail.length;

  const productImages = [
    "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  ];

  return (
    <section className="relative w-full overflow-hidden min-h-screen">
      <div className="flex flex-col lg:flex-row h-full">
        {/* Text goes below image on mobile */}
        <HeroImage
          heroCount={heroCount}
          setHeroCount={setHeroCount}
          heroDetail={heroDetail}
          productImages={productImages}
          totalSlides={totalSlides}
        />
        <HeroText
          heroCount={heroCount}
          setHeroCount={setHeroCount}
          heroDetail={heroDetail}
          totalSlides={totalSlides}
        />
      </div>
      <ProgressBar heroCount={heroCount} totalSlides={totalSlides} />
    </section>
  );
};

export default Hero;
