import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Asosiy', id: 'hero' },
    { name: 'Men haqimda', id: 'about' },
    { name: "Ko'nikmalar", id: 'skills' },
    { name: 'Loyihalar', id: 'projects' },
    { name: 'Aloqa', id: 'contact' },
  ];

  const handleScroll = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-zinc-950/90 backdrop-blur-md border-b border-purple-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button
            type="button"
            onClick={() => handleScroll('hero')}
            className="text-2xl font-bold text-zinc-100 tracking-wider cursor-pointer bg-transparent border-none"
          >
            NURBEK<span className="text-purple-500">.</span>
          </button>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.name}
                onClick={() => handleScroll(link.id)}
                className="text-zinc-300 hover:text-purple-400 transition-colors duration-300 text-sm font-medium cursor-pointer bg-transparent border-none"
              >
                {link.name}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleScroll('contact')}
              className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium transition-all duration-300 shadow-lg shadow-purple-600/20 cursor-pointer border-none"
            >
              Bog'lanish
            </button>
          </div>

          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="text-zinc-300 hover:text-purple-400 focus:outline-none p-2 bg-transparent border-none cursor-pointer"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-zinc-950 border-b border-purple-500/20 px-4 pt-2 pb-4 space-y-2">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.name}
              onClick={() => handleScroll(link.id)}
              className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-zinc-300 hover:text-purple-400 hover:bg-zinc-900 transition-colors bg-transparent border-none cursor-pointer"
            >
              {link.name}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleScroll('contact')}
            className="block w-full text-center px-4 py-2 mt-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-base font-medium cursor-pointer border-none"
          >
            Bog'lanish
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
