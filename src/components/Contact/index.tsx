const COLLABORATION_FOOTER = 'Based in the UK';

const Contact = () => {
  const collaborationAreas = [
    {
      title: 'Project Management',
      description:
        'Agile methodologies, team leadership, and operational strategy'
    },
    {
      title: 'Digital Operations',
      description:
        'Dashboard development, compliance frameworks, and automation'
    },
    {
      title: 'Consulting',
      description: 'Carbon supply chains, QA processes, and team mentoring'
    },
  ];

  return (
    <section id="contact" className="py-5 sm:py-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-5 sm:mb-8">
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Let&apos;s Connect
          </h2>
        </div>

        <div className="bg-white/5 p-6 rounded-2xl backdrop-blur-sm border border-white/10 mb-10">
          <div className="grid md:grid-cols-2 gap-5 sm:gap-12">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-white mb-1 sm:mb-2">
                Primary Email
              </h3>
              <a
                href="mailto:Walkersavvy3@gmail.com"
                className="text-blue-400 hover:text-blue-300 transition-colors duration-300 text-lg font-medium"
              >
                Walkersavvy3@gmail.com
              </a>
            </div>

            <div className="text-center">
              <h3 className="text-lg font-semibold text-white mb-1 sm:mb-2">
                Location
              </h3>
              <p className="text-gray-300 text-lg">United Kingdom</p>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-5 text-center">
            Areas of Collaboration
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            {collaborationAreas.map((area, index) => (
              <div
                key={index}
                className="bg-white/5 p-3 sm:p-7 rounded-2xl backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl text-center group"
              >
                <h4 className="text-lg sm:text-xl font-semibold text-white mb-2 group-hover:text-blue-300 transition-colors duration-300">
                  {area.title}
                </h4>
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center pt-5 sm:pt-10 border-t border-white/10">
          <p className="text-gray-400">{COLLABORATION_FOOTER}</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
