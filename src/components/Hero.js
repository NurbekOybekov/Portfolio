import React from 'react';

const Hero = () => {
  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-zinc-950 overflow-hidden pt-16">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-900/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm font-medium">
          Salom, mening portfoliimga xush kelibsiz
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-zinc-100 tracking-tight mb-6">
          Men <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600">Oybekov Nurbek</span>
          <br />
          Frontend Dasturchiman
        </h1>

        <p className="max-w-2xl mx-auto text-base sm:text-lg text-zinc-400 mb-10 leading-relaxed">
          Zamonaviy, tezkor va foydalanuvchilar uchun qulay veb-interfeyslar yarataman. 
          Asosiy e'tiborim toza kod, moslashuvchan dizayn va yuqori samaradorlikka qaratilgan.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => handleScroll('projects')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-medium transition-all duration-300 shadow-lg shadow-purple-600/25 cursor-pointer border-none"
          >
            Loyihalarimni ko'rish
          </button>
          <button
            type="button"
            onClick={() => handleScroll('contact')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-purple-500/30 font-medium transition-all duration-300 cursor-pointer"
          >
            Bog'lanish
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;