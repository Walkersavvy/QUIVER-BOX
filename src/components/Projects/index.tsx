const Projects = () => {
  const projects = [
    {
      title: 'Kebulan Grid UK Ltd',
      role: 'Technical Program Manager',
      description:
        'Leading compliance and operational excellence for sustainable carbon supply chains.',
      achievements: [
        'Built GitHub-based compliance repositories for multidisciplinary teams',
        'Developed Notion dashboards for CRM, financial modeling, and QA metrics',
        'Facilitated agile ceremonies and coordinated PAC supply chain workflows',
      ],
      technologies: ['GitHub', 'Notion', 'Agile', 'CRM'],
      gradient: 'from-blue-500/20 to-cyan-500/20',
    },
    {
      title: 'Magar Integrated Services Nigeria Ltd',
      role: 'Project Manager',
      description:
        'Streamlining energy sector operations through automation and team development.',
      achievements: [
        'Led QA automation pipelines and compliance documentation for energy contracts',
        'Mentored junior QA analysts and designed comprehensive onboarding programs',
        'Implemented efficient workflow management systems',
      ],
      technologies: ['QA Automation', 'Selenium', 'Jenkins', 'Documentation'],
      gradient: 'from-purple-500/20 to-pink-500/20',
    },
    {
      title: 'AirCom',
      role: 'Project Manager',
      description:
        'Air compliance regulatory app for travel users ensuring regulatory adherence.',
      achievements: [
        'Managed end-to-end product development lifecycle',
        'Coordinated cross-functional teams for compliance integration',
        'Delivered user-friendly regulatory solution for travel industry',
      ],
      technologies: ['Mobile App', 'Compliance', 'Travel Tech', 'Regulatory'],
      gradient: 'from-green-500/20 to-emerald-500/20',
    },
    {
      title: 'SUP - Supplier Bridge App',
      role: 'Project Manager',
      description:
        'Bridging the gap between manufacturers and suppliers through digital solutions.',
      achievements: [
        'Designed supplier-manufacturer connection platform',
        'Streamlined supply chain communication processes',
        'Enhanced operational efficiency for manufacturing partnerships',
      ],
      technologies: [
        'Supply Chain',
        'B2B Platform',
        'Manufacturing',
        'Digital Bridge',
      ],
      gradient: 'from-orange-500/20 to-red-500/20',
    },
    {
      title: 'Everydaytools.online',
      role: 'PM/Data Analysis',
      description:
        'Digital toolbox for daily productivity tasks from PDF generation to prompt writing.',
      achievements: [
        'Built comprehensive productivity platform with multiple tools',
        'Analyzed user data to optimize tool performance and usability',
        'Managed development of PDF generators and writing assistants',
      ],
      technologies: [
        'Web Platform',
        'Data Analysis',
        'Productivity Tools',
        'PDF Generation',
      ],
      gradient: 'from-indigo-500/20 to-purple-500/20',
    },
  ];

  return (
    <section id="projects" className="py-5 sm:py-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-5 sm:mb-9 tracking-tight">
            Projects
          </h2>
        </div>

        <div className="flex flex-col gap-4 mb-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white/5 p-6 rounded-2xl backdrop-blur-md border border-white/10 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="mb-2 flex items-center">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white">{project.title}</h3>
                  <p className="text-blue-400 font-medium text-sm mb-1">{project.role}</p>
                </div>
              </div>
              <p className="text-gray-300 text-sm mb-1">{project.description}</p>
              <div className="mb-3">
                <h4 className="text-white font-semibold text-sm mb-2">Key Achievements:</h4>
                <ul className="space-y-2">
                  {project.achievements.map((achievement, achIndex) => (
                    <li key={achIndex} className="text-gray-400 flex items-start text-xs">
                      <span className="text-blue-400 mr-2">▸</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-3 py-1 bg-white/10 text-blue-300 rounded-lg text-xs font-medium border border-blue-500/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center bg-white/5 p-5 rounded-2xl backdrop-blur-md border border-white/10">
          <h3 className="text-lg sm:text-2xl font-bold text-white mb-2">
            Ready to Collaborate?
          </h3>
          <p className="text-sm sm:text-md text-gray-400 mb-2 mx-auto">
            Open to digital agency collaborations and B2B/B2C service provision.
          </p>
          <p className="text-white font-medium text-sm sm:text-md mb-2">
            Let&apos;s build something resilient and impactful together.
          </p>
          <a
            href="mailto:Walkersavvy3@gmail.com"
            className="border-1 border-white/15 bg-white/5 hover:bg-white/10 inline-flex items-center px-4 py-2 text-white/80 hover:text-white rounded-xl font-medium transition-all duration-300 transform hover:scale-104 shadow-lg hover:shadow-xl"
          >
            Start a Conversation
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
