import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";

import { Autoplay } from "swiper/modules";

import "swiper/css";

const slides = [
  {
    title: "Catch Legendary Pokemon",

    subtitle: "Discover futuristic pokemon marketplace experience.",

    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",

    gradient: "from-blue-500/30 via-cyan-500/20 to-transparent",

    button: "from-blue-500 to-cyan-500",
  },

  {
    title: "Build Dream Team",

    subtitle: "Collect powerful pokemon for your next battle.",

    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png",

    gradient: "from-green-500/30 via-emerald-500/20 to-transparent",

    button: "from-green-500 to-emerald-500",
  },

  {
    title: "Future Pokemon Market",

    subtitle: "Premium dark futuristic pokemon marketplace.",

    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png",

    gradient: "from-yellow-500/30 via-orange-500/20 to-transparent",

    button: "from-yellow-500 to-orange-500",
  },
];

const HeroSlider = () => {
  return (
    <div className="w-full">
      <Swiper
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        modules={[Autoplay]}
        autoplay={{
          delay: 4000,
        }}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="
              relative
              overflow-hidden
              bg-black
              min-h-[auto]
              md:min-h-screen
              flex
              items-center
            "
            >
              {/* BLUR */}
              <div
                className={`
                  absolute
                  inset-0
                  bg-gradient-to-br
                  ${slide.gradient}
                  blur-3xl
                `}
              />

              {/* CONTENT */}
              <div
                className="
                relative
                z-10
                w-full
                max-w-7xl
                mx-auto
                px-5
                md:px-10
                py-24
                md:py-0
                grid
                md:grid-cols-2
                items-center
                gap-10
              "
              >
                {/* TEXT */}
                <div className="text-center md:text-left">
                  <p
                    className="
                    uppercase
                    tracking-[5px]
                    text-white/50
                    text-xs
                    md:text-sm
                  "
                  >
                    Pokemon Store
                  </p>

                  <h1
                    className="
                    text-white
                    text-4xl
                    sm:text-5xl
                    md:text-7xl
                    font-black
                    leading-tight
                    mt-5
                  "
                  >
                    <span
                      className="
                      bg-gradient-to-r
                      from-white
                      to-white/40
                      bg-clip-text
                      text-transparent
                    "
                    >
                      {slide.title}
                    </span>
                  </h1>

                  <p
                    className="
                    text-white/60
                    text-base
                    md:text-xl
                    leading-7
                    md:leading-9
                    mt-6
                    max-w-xl
                    mx-auto
                    md:mx-0
                  "
                  >
                    {slide.subtitle}
                  </p>

                  <button
                    className={`
                      mt-8
                      bg-gradient-to-r
                      ${slide.button}
                      px-8
                      md:px-10
                      py-4
                      rounded-2xl
                      text-white
                      font-bold
                      shadow-2xl
                      hover:scale-105
                      transition
                      duration-300
                    `}
                  >
                    Explore Now
                  </button>
                </div>

                {/* IMAGE */}
                <div className="flex justify-center">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="
                      w-[240px]
                      sm:w-[320px]
                      md:w-[650px]
                      object-contain
                      drop-shadow-[0_0_80px_rgba(255,255,255,0.2)]
                      hover:scale-110
                      transition
                      duration-500
                    "
                  />
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroSlider;
