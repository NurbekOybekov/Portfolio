import React, { useState } from 'react';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('Hammasi');

  const projectList = [
    {
      title: 'Kelvi AI - Sun\'iy Intellekt ustozi',
      category: 'React',
      description: 'Ingliz tilini o\'rgatadigan shaxsiy sun\'iy intellekt yordamchisi va o\'qitish platformasi.',
      details: 'Foydalanuvchilarga ingliz tilini o\'rganishda yordam beruvchi, zamonaviy dizayn va qulay interfeysga ega sun\'iy intellektga asoslangan interaktiv veb-ilova.',
      tags: ['React', 'Tailwind CSS', 'AI UI'],
      github: 'https://github.com',
      demo: 'https://t.me/wtrder',
    },
    {
      title: 'Shaxsiy Portfolio Veb-sayti',
      category: 'React',
      description: 'React va Tailwind CSS yordamida yozilgan zamonaviy qora-binafsharang portfolio loyihasi.',
      details: 'Frontend dasturchi uchun mo\'ljallangan, barcha qurilmalarga moslashuvchan, silliq navigatsiya va telegram orqali xabar yuborish tizimiga ega shaxsiy sayt.',
      tags: ['React', 'Tailwind CSS', 'JavaScript'],
      github: 'https://github.com',
      demo: 'https://t.me/wtrder',
    },
    {
      title: 'Viloyatlararo Taksi Xizmati',
      category: 'JavaScript',
      description: 'Viloyatlar o\'rtasida qatnovchi taksi va yo\'lovchilarni o\'zaro bog\'lovchi qulay platforma.',
      details: 'Haydovchilar va yo\'lovchilar uchun qidiruv tizimi, marshrutlar va tezkor bog\'lanish imkoniyatlarini taqdim etuvchi amaliy veb-loyihasi.',
      tags: ['JavaScript', 'Tailwind CSS', 'UI/UX'],
      github: 'https://github.com',
      demo: 'https://t.me/wtrder',
    },
  ];

  const categories = ['Hammasi', 'React', 'JavaScript'];

  const filteredProjects = filter === 'Hammasi'
    ? projectList
    : projectList.filter((item) => item.category === filter);

  return (
    <div className="py-24 bg-zinc-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100 tracking-tight">
            Mening <span className="text-purple-500">Loyihalarim</span>
          </h2>
          <div className="w-16 h-1 bg-purple-600 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="flex justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              type="button"
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer border-none ${
                filter === cat
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/25'
                  : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-purple-500/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className="bg-zinc-900 rounded-2xl border border-purple-500/20 overflow-hidden hover:border-purple-500/50 transition-all duration-300 shadow-xl flex flex-col justify-between"
            >
              <div className="p-6 sm:p-8">
                <h3 className="text-xl font-bold text-zinc-100 mb-3">
                  {project.title}
                </h3>
                <p className="text-zinc-400 text-sm sm:text-base mb-6 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-purple-500/10 text-purple-300 border border-purple-500/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="px-6 py-4 bg-zinc-950/50 border-t border-purple-500/10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="text-sm font-medium text-purple-400 hover:text-purple-300 transition-colors cursor-pointer bg-transparent border-none"
                >
                  Batafsil &rarr;
                </button>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-zinc-400 hover:text-zinc-200 transition-colors"
                >
                  GitHub &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-zinc-900 border border-purple-500/30 rounded-2xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white text-xl font-bold cursor-pointer bg-transparent border-none"
            >
              ✕
            </button>
            <h3 className="text-2xl font-bold text-zinc-100 mb-3">
              {selectedProject.title}
            </h3>
            <p className="text-zinc-300 text-sm leading-relaxed mb-6">
              {selectedProject.details}
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {selectedProject.tags.map((tag, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-purple-600/20 text-purple-300"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex gap-4">
              <a
                href={selectedProject.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center py-2.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium transition-colors"
              >
                Murojaat qilish
              </a>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-6 py-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-sm font-medium transition-colors cursor-pointer border-none"
              >
                Yopish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;