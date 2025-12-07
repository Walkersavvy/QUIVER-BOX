const About = () => {
  return (
    <section id="about" className="py-5 sm:py-16 w-screen px-4 sm:px-6 flex items-center justify-center">
      <div className="max-w-5xl flex flex-col items-center justify-center gap-4">
        <div className="text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            About Me
          </h2>
        </div>

        <div className="flex flex-col items-center gap-2 sm:gap-4">
          <div className="flex flex-col gap-3">
            <p className="text-sm sm:text-lg text-center text-gray-300 leading-relaxed sm:px-4">
              I&apos;m Collins Uchenna, a Project Manager and Digital Operational Strategist with a proven Track
               record of successfully leading distributed teams across the UK, US and Nigeria. i Specialize in designing
               and building scalable systems, Now Shifting my focus to DevOps, I am actively transforming my technical and 
               strategic skills into Full-Stack DevOps Capabilities, emphasizing Infrastrature as Code (IaC) and Continuous 
                Integration/Continuous Deployment (CI/CD), and DevSecOps principiles to accelerate value delivery and maintain
                operational excellence
              
              
              
              .
            </p>

            <p className="text-md sm:text-lg text-center text-gray-300 leading-relaxed sm:px-4">
              With expertise in agile project management, operational dashboard
              development, and technical documentation On Github, I bridge the gap between
              operational strategy and technical precision to deliver impactful
              results.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 skills pt-4 sm:pt-8">
              {[
                'Project Management',
                'Operational Strategy',
                'Team Leadership',
                'Digital Operations',
              ].map((skill) => (
                <span
                  key={skill}
                  className="bg-white/10 rounded-xl text-white text-xs sm:text-sm font-medium backdrop-blur-sm border border-white/10 hover:bg-white/20 hover:border-white/20 transition-all duration-300 px-4 py-2 flex items-center justify-center"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
