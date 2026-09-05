const expertiseAreas = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    title: "Production Incident Management",
    description: "Direct end-to-end resolution of Sev 1/Sev 0 production incidents. Acting as the primary escalation point for complex Tier-1 cases with strict SLA adherence."
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Digital Experience Platforms",
    description: "Advanced troubleshooting across Acquia ecosystem — Drupal, Acquia Search (SearchStax), Site Studio, Acquia DAM, Platform Mail, and Git repositories."
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Automation & Tooling",
    description: "Collaborate with engineering teams to build, test, and troubleshoot internal automation tools using Python and Bash scripting to reduce manual toil."
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    title: "CI/CD & Deployments",
    description: "Diagnose and resolve complex CI/CD and deployment pipeline issues utilizing Kubernetes, Docker, Linux, and Acquia Pipelines (powered by GitLab)."
  }
];

export default function ExpertiseGrid() {
  return (
    <section id="experience" className="py-24 bg-slate-900/30">
      <div className="section-container">
        <div className="text-center mb-16">
          <p className="section-heading">What I Do</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Building & Supporting Enterprise Systems
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {expertiseAreas.map((area, index) => (
            <div
              key={index}
              className="card group cursor-default"
            >
              <div className="text-cyan-400 mb-4 group-hover:text-cyan-300 transition-colors">
                {area.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {area.title}
              </h3>
              <p className="text-slate-400 leading-relaxed">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
