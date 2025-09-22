"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-400/20 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-[url('/stars-pattern.svg')] opacity-30"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[70vh]">
          {/* Left Content */}
          <div className="text-white space-y-8">
            <div className="space-y-4">
              <p className="text-orange-400 font-medium tracking-wider uppercase text-sm md:text-base">
                What's Your Sign?
              </p>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Read Your Daily
                <br />
                <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-yellow-400 bg-clip-text text-transparent">
                  Horoscope Today
                </span>
              </h1>

              <p className="text-gray-300 text-lg md:text-xl max-w-md leading-relaxed">
                Consectetur adipiscing elit, sed do eiusmod tempor
                incididuesdeentitut labore etesde dolore magna aliquapspendisse
                and the gravida.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                READ MORE
              </Link>

              <Link
                href="/horoscope"
                className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-orange-400 text-orange-400 hover:bg-orange-400 hover:text-white font-semibold rounded-lg transition-all duration-300"
              >
                Get Reading
              </Link>
            </div>
          </div>

          {/* Right Content - Rotating Zodiac Wheel */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Rotating Zodiac Circle */}
              <div className="relative w-80 h-80 md:w-96 md:h-96 lg:w-[500px] lg:h-[500px]">
                <Image
                  src="https://kamleshyadav.com/html/astrology/version-2/assets/images/banner_image.png"
                  alt="Zodiac Wheel"
                  fill
                  className="rotating-zodiac-wheel object-contain drop-shadow-2xl"
                  priority
                  sizes="(max-width: 768px) 320px, (max-width: 1024px) 384px, 500px"
                />

                {/* Center Glow Effect */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-full opacity-60 blur-xl animate-pulse"></div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-orange-400 rounded-full animate-bounce opacity-70"></div>
              <div className="absolute -bottom-6 -right-6 w-6 h-6 bg-yellow-400 rounded-full animate-bounce delay-1000 opacity-70"></div>
              <div className="absolute top-1/4 -right-8 w-4 h-4 bg-orange-300 rounded-full animate-pulse opacity-60"></div>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <div className="flex justify-between items-center mt-12 lg:mt-20">
          <button className="group flex items-center justify-center w-12 h-12 bg-slate-700 hover:bg-orange-500 rounded-full transition-all duration-300 transform hover:scale-110">
            <ChevronLeft className="w-6 h-6 text-white group-hover:text-white" />
          </button>

          <div className="hidden sm:flex space-x-2">
            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
            <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
            <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
          </div>

          <button className="group flex items-center justify-center w-12 h-12 bg-slate-700 hover:bg-orange-500 rounded-full transition-all duration-300 transform hover:scale-110">
            <ChevronRight className="w-6 h-6 text-white group-hover:text-white" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
