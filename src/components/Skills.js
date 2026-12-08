import React from 'react';

const Skills = () => {
  const skills = [
    { name: 'HTML5', level: 'Mukammal' },
    { name: 'CSS3', level: 'Mukammal' },
    { name: 'JavaScript (ES6+)', level: 'Yuqori' },
    { name: 'React.js', level: 'Yuqori' },
    { name: 'Tailwind CSS', level: 'Yuqori' },
    { name: 'Git & GitHub', level: 'Yaxshi' },
    { name: 'Responsive Design', level: 'Mukammal' },
    { name: 'REST API', level: 'Yaxshi' },
  ];

  return (
    <div className="py-24 bg-zinc-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100 tracking-tight">
            Texnologiyalar & <span className="text-purple-500">Ko'nikmalar</span>
          </h2>
          <div className="w-16 h-1 bg-purple-600 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="bg-zinc-900 p-6 rounded-xl border border-purple-500/20 hover:border-purple-500/60 hover:-translate-y-1 transition-all duration-300 shadow-lg group"
            >
              <div className="w-10 h-10 rounded-lg bg-purple-600/10 border border-purple-500/30 flex items-center justify-center mb-4 group-hover:bg-purple-600/20 transition-colors">
                <span className="text-purple-400 font-bold text-lg">
                  {skill.name.charAt(0)}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-zinc-100 mb-1">
                {skill.name}
              </h3>
              <p className="text-sm text-purple-400 font-medium">
                {skill.level}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;