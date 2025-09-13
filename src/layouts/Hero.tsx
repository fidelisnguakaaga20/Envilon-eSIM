import React from "react";

interface HeroProps {
  backgroundImage: string; // URL or import
  title: string;
  subtitle?: string;
  ctaText?: string;
  onCtaClick?: () => void;
}

const Hero: React.FC<HeroProps> = ({
  backgroundImage,
  title,
  subtitle,
  ctaText,
  onCtaClick,
}) => {
  return (
    <section
      className="relative w-full h-[70vh] flex items-center justify-center text-center text-white"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay for better text contrast */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl px-4">
        <h1 className="text-3xl sm:text-5xl font-bold mb-4">{title}</h1>
        {subtitle && (
          <p className="text-lg sm:text-xl mb-6">{subtitle}</p>
        )}
        {ctaText && (
          <button
            onClick={onCtaClick}
            className="bg-teal-600 hover:bg-teal-700 px-6 py-3 rounded-md text-white font-semibold"
          >
            {ctaText}
          </button>
        )}
      </div>
    </section>
  );
};

export default Hero;
