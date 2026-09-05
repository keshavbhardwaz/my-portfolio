const journeySteps = [
  {
    year: "2012-2016",
    title: "Foundation Years",
    company: "Guru Jambheshwar University of Science & Technology",
    description: "Completed Bachelor of Technology in Electronics & Communication Engineering (ECE). Built the technical foundation that would later support my career in platform engineering.",
    highlight: "B.Tech in ECE"
  },
  {
    year: "June 2021",
    title: "The Telecom Scale",
    company: "Diksha Technology · Bharti Airtel",
    description: "Provided database management and infrastructure support for Bharti Airtel's 'My Airtel My Offer (MAMO)' production environment. Executed Linux OS patching, database purging, and server migrations. Managed 24x7 UNIX server monitoring and full incident lifecycle.",
    highlight: "Software Engineer"
  },
  {
    year: "Dec 2022",
    title: "Enterprise DXP Era",
    company: "Acquia",
    description: "Joined as Support Engineer handling Sev 1/Sev 0 production incidents. Advanced troubleshooting across the Acquia ecosystem. Led Tier-1 support team achieving 20% improvement in resolution time through mentoring and process optimization.",
    highlight: "Support Engineer"
  },
  {
    year: "Present",
    title: "The DevOps Evolution",
    company: "Continuous Growth",
    description: "Expanding into Site Reliability Engineering. Building expertise in Docker, Kubernetes, and AWS to bridge application support with modern cloud deployment. Leveraging ML/AI models to improve platform reliability and automate workflows.",
    highlight: "SRE & DevOps Focus"
  }
];

export default function Timeline() {
  return (
    <section className="py-24">
      <div className="section-container">
        <div className="text-center mb-16">
          <p className="section-heading">The Journey</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            From Telecom to Cloud Native
          </h2>
        </div>

        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-slate-700 to-slate-800 md:-translate-x-1/2" />

          {journeySteps.map((step, index) => (
            <div
              key={index}
              className={`relative flex flex-col md:flex-row gap-8 mb-12 last:mb-0 ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-slate-950 border-2 border-cyan-500 rounded-full md:-translate-x-1/2 -translate-x-1/2 mt-1.5" />

              {/* Year badge - mobile */}
              <div className="md:hidden pl-8">
                <span className="inline-block px-3 py-1 bg-cyan-500/10 text-cyan-400 text-sm font-semibold rounded-full">
                  {step.year}
                </span>
              </div>

              {/* Content card */}
              <div className={`flex-1 pl-8 md:pl-0 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                {/* Year badge - desktop */}
                <span className="hidden md:inline-block px-3 py-1 bg-cyan-500/10 text-cyan-400 text-sm font-semibold rounded-full mb-3">
                  {step.year}
                </span>

                <h3 className="text-xl font-bold text-white mt-2 mb-1">
                  {step.title}
                </h3>
                <p className="text-cyan-400 text-sm font-medium mb-3">
                  {step.company}
                </p>
                <p className="text-slate-400 leading-relaxed mb-3">
                  {step.description}
                </p>
                <span className="inline-block px-3 py-1 bg-slate-800 text-slate-300 text-xs font-medium rounded-md">
                  {step.highlight}
                </span>
              </div>

              {/* Empty space for alternating layout */}
              <div className="hidden md:block flex-1" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
