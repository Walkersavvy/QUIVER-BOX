const Skills = () => {
  const skills = [
    {
      category: 'Project Management',
      items: [
        'Agile Project Management',
        'Sprint Facilitation',
        'Stakeholder Alignment',
        'Cross-functional Team Leadership',
      ]
    },
    {
      category: 'Technical Tools',
      items: ['GitHub', 'Selenium', 'Jenkins', 'Postman', 'QA Automation']
    },
    {
      category: 'Operational Platforms',
      items: [
        'Notion',
        'Github',
        'Asana',
        'Dashboard Development',
        'Technical Documentation',
      ]
    },
    {
      category: 'Specialized Skills',
      items: [
        'Manual Testing',
        'Compliance Documentation',
        'Onboarding Frameworks',
        'CRM Development',
      ]
    },
  ];

  const coreCompetencies = [
    'Operational Dashboard Development',
    'QA Automation & Manual Testing',
    'Technical Documentation',
    'Agile Ceremonies',
    'Compliance Frameworks',
    'Team Mentoring',
  ];

  return (
    <section id="skills" className="py-5 sm:py-16 px-4 sm:px-6 w-screen flex items-center justify-center">
      <div className="max-w-6xl mx-auto">
        <div className="text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-5 sm:mb-9 tracking-tight">
            Skills & Expertise
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {skills.map((skillGroup, index) => (
            <div
              key={index}
              className="bg-white/5 p-5 rounded-2xl backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl group"
            >
              <div className="text-center mb-8">
                <h3 className="text-lg font-bold text-white/70 group-hover:text-white transition-colors duration-300">
                  {skillGroup.category}
                </h3>
              </div>

              <div className="space-y-3">
                {skillGroup.items.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="px-4 py-3 bg-white/5 rounded-xl text-center text-gray-300 text-sm hover:bg-white/10 hover:text-white transition-all duration-300 border border-white/5 hover:border-white/20"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Core Competencies */}
        <div className="text-center flex items-center justify-center">
          <div className="flex max-w-5xl flex-wrap justify-center gap-3 p-4 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm shadow-sm">
            {coreCompetencies.map((competency, index) => (
              <span
                key={index}
                className="px-3 py-1 text-sm font-medium text-gray-100 bg-white/5 rounded-full border border-white/10 shadow hover:bg-white/15 transition-all duration-200"
              >
                {competency}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
