import React, { useState, useEffect } from "react";
import Hero from "../component/Hero";


const HomePage = () => {
  const [heroCount, setHeroCount] = useState(0);
  const totalSlides = 3;

  const heroDetail = [
    {
      text1: "Choose your Perfect Soap ",
      text2: "Indulge in luxurious handcrafted soaps made with natural ingredients for radiant, healthy skin.",
      productName: "Lavender Bliss Soap",
      price: "$12.99",
    },
    {
      text1: "Discover Natural Beauty Solutions",
      text2: "Premium organic soaps infused with essential oils and botanical extracts for ultimate skincare.",
      productName: "Rose Garden Luxury",
      price: "$15.99",
    },
    {
      text1: "Experience Premium Skincare",
      text2: "Artisan-crafted soaps with moisturizing shea butter and vitamin E for silky smooth skin.",
      productName: "Honey Oat Gentle",
      price: "$13.99",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroCount((prev) => (prev + 1) % totalSlides);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-white">
      <Hero
        heroCount={heroCount}
        setHeroCount={setHeroCount}
        heroDetail={heroDetail}
      />
    </main>
  );
};

export default HomePage;
