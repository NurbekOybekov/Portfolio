import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-zinc-950 border-t border-purple-500/20 py-8 text-center text-zinc-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p>&copy; {new Date().getFullYear()} Oybekov Nurbek. Barcha huquqlar himoyalangan.</p>
      </div>
    </footer>
  );
};

export default Footer;