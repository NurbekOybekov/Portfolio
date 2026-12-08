import React from 'react';

const About = () => {
  return (
    <div className="py-24 bg-zinc-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100 tracking-tight">
            Men <span className="text-purple-500">Haqimda</span>
          </h2>
          <div className="w-16 h-1 bg-purple-600 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="bg-zinc-900 p-8 rounded-2xl border border-purple-500/20 shadow-xl">
            <h3 className="text-2xl font-semibold text-zinc-100 mb-4">
              Frontend olamidagi qadamlarim
            </h3>
            <p className="text-zinc-400 leading-relaxed mb-6">
              Mening ismim Oybekov Nurbek, 16 yoshdaman. Frontend dasturlash yo'nalishida faoliyat yuritaman va zamonaviy veb-ilovalar yaratishga qiziqaman. Kod yozish jarayonida har doim tozalik va qulaylikka e'tibor qarataman.
            </p>
            <p className="text-zinc-400 leading-relaxed">
              O'zbek, rus va ingliz tillarida erkin muloqot qila olaman. Bu esa xalqaro texnologiyalar va manbalar bilan ishlashda katta yordam beradi.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-zinc-900 p-6 rounded-xl border border-purple-500/20 text-center">
              <span className="block text-3xl font-bold text-purple-400 mb-2">16</span>
              <span className="text-zinc-400 text-sm">Yoshim</span>
            </div>

            <div className="bg-zinc-900 p-6 rounded-xl border border-purple-500/20 text-center">
              <span className="block text-3xl font-bold text-purple-400 mb-2">3+</span>
              <span className="text-zinc-400 text-sm">Tillar (O'zbek, Rus, Ingliz)</span>
            </div>

            <div className="bg-zinc-900 p-6 rounded-xl border border-purple-500/20 text-center sm:col-span-2">
              <span className="block text-xl font-bold text-purple-400 mb-2">React & Tailwind CSS</span>
              <span className="text-zinc-400 text-sm">Asosiy ishlatadigan texnologiyalarim</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;