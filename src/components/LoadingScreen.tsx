"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

const LoadingScreen = ({ onLoadingComplete }: LoadingScreenProps) => {
  const [progress, setProgress] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const timer = setInterval(() => {
      setProgress((prevProgress) => {
        if (prevProgress >= 100) {
          clearInterval(timer);
          setTimeout(onLoadingComplete, 300); // Small delay for smooth transition
          return 100;
        }
        return prevProgress + 3.33; // Increase to complete in ~3 seconds (100/30 iterations)
      });
    }, 100); // Update every 100ms

    return () => clearInterval(timer);
  }, [mounted, onLoadingComplete]);

  if (!mounted) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[9999] bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 flex items-center justify-center">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-400/20 via-transparent to-transparent"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 left-10 w-2 h-2 bg-orange-400 rounded-full animate-pulse"></div>
          <div className="absolute top-20 right-16 w-1 h-1 bg-yellow-300 rounded-full animate-pulse delay-300"></div>
          <div className="absolute bottom-32 left-20 w-1.5 h-1.5 bg-orange-300 rounded-full animate-pulse delay-700"></div>
          <div className="absolute bottom-20 right-10 w-2 h-2 bg-yellow-400 rounded-full animate-pulse delay-1000"></div>
        </div>
      </div>

      <div className="relative z-10 text-center max-w-md mx-auto px-4">
        {/* Rotating Logo */}
        <div className="relative mb-8">
          <div className="w-24 h-24 md:w-32 md:h-32 mx-auto relative">
            <Image
              src="/loader.png"
              alt="Astrology Logo"
              fill
              className="object-contain rotating-logo"
              priority
              unoptimized // In case the image optimization causes issues
            />
          </div>

          {/* Multi-layered Glow Effect */}
          <div className="absolute inset-0 -m-4">
            <div className="w-full h-full bg-gradient-to-r from-orange-400/20 to-yellow-400/20 rounded-full blur-2xl animate-pulse"></div>
          </div>
          <div className="absolute inset-0 -m-2">
            <div className="w-full h-full bg-gradient-to-r from-orange-500/30 to-yellow-500/30 rounded-full blur-xl animate-pulse delay-300"></div>
          </div>
        </div>

        {/* Loading Text */}
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              <span className="bg-gradient-to-r from-orange-400 via-yellow-400 to-orange-400 bg-clip-text text-transparent animate-pulse">
                Astrology Bracelets
              </span>
            </h2>

            <p className="text-gray-300 text-sm md:text-base">
              Connecting you with cosmic energy...
            </p>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="w-64 h-2 bg-slate-700/50 rounded-full mx-auto overflow-hidden backdrop-blur-sm">
              <div
                className="h-full bg-gradient-to-r from-orange-400 to-yellow-400 rounded-full transition-all duration-300 ease-out relative"
                style={{ width: `${Math.min(progress, 100)}%` }}
              >
                {/* Shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
              </div>
            </div>

            <p className="text-orange-300 text-sm font-medium">
              {Math.round(Math.min(progress, 100))}% Complete
            </p>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute -top-10 -left-10 w-4 h-4 bg-yellow-400/70 rounded-full animate-bounce"></div>
        <div className="absolute -bottom-10 -right-10 w-3 h-3 bg-orange-400/60 rounded-full animate-bounce delay-1000"></div>
        <div className="absolute top-1/4 -right-16 w-2 h-2 bg-orange-300/50 rounded-full animate-pulse delay-500"></div>
        <div className="absolute bottom-1/3 -left-12 w-1.5 h-1.5 bg-yellow-300/40 rounded-full animate-pulse delay-1500"></div>
      </div>
    </div>
  );
};

export default LoadingScreen;
