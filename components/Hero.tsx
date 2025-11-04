import React, { useState, useEffect } from 'react';
import { getSiteSettings } from '../api';
import { HeroSettings } from '../types';

const Hero: React.FC = () => {
  const [offsetY, setOffsetY] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [settings, setSettings] = useState<HeroSettings | null>(null);

  useEffect(() => {
    const siteSettings = getSiteSettings();
    setSettings(siteSettings.hero);

    const handleScroll = () => {
      setOffsetY(window.pageYOffset);
    };

    window.addEventListener('scroll', handleScroll);
    // Trigger animation shortly after mount
    const timer = setTimeout(() => setIsLoaded(true), 100);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  if (!settings) {
    return <section className="relative h-[60vh] md:h-[80vh] bg-gray-200 animate-pulse"></section>;
  }

  return (
    <section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-white font-lato overflow-hidden">
      {/* Background with Parallax */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-300 ease-out"
        style={{
          backgroundImage: `url('${settings.backgroundImageUrl}')`,
          transform: `translateY(${offsetY * 0.3}px) scale(1.15)`,
        }}
      ></div>
      {/* Overlay */}
      <div className="absolute inset-0 bg-black opacity-50"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <h1
          className={`text-4xl md:text-6xl font-black uppercase tracking-wider mb-4 transition-all duration-700 ease-out delay-200 ${
            isLoaded ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 translate-y-4'
          }`}
        >
          {settings.title.split('Angola')[0]}<span className="text-remar-highlight">Angola</span>{settings.title.split('Angola')[1]}
        </h1>
        <p
          className={`text-lg md:text-2xl mb-8 max-w-3xl mx-auto transition-all duration-700 ease-out delay-500 ${
            isLoaded ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 translate-y-4'
          }`}
        >
          {settings.subtitle}
        </p>
        <a
          href="#help"
          className={`bg-remar-highlight hover:bg-yellow-400 text-remar-green-dark font-bold py-3 px-8 rounded-full shadow-xl text-lg transition-all transform hover:scale-105 hover:shadow-2xl duration-700 ease-out delay-700 ${
            isLoaded ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4'
          }`}
        >
          {settings.buttonText}
        </a>
      </div>
    </section>
  );
};

export default Hero;