const articles = [
  {
    date: "2024",
    title: "Debugging Drupal Performance Issues on Acquia Cloud",
    category: "Drupal",
    categoryColor: "bg-blue-500/10 text-blue-400"
  },
  {
    date: "2024",
    title: "Getting Started with Docker: A Support Engineer's Perspective",
    category: "DevOps",
    categoryColor: "bg-emerald-500/10 text-emerald-400"
  },
  {
    date: "2023",
    title: "Lessons from Telecom-Scale Database Operations",
    category: "Operations",
    categoryColor: "bg-orange-500/10 text-orange-400"
  },
  {
    date: "2023",
    title: "The Art of Calm Under Pressure: Incident Management",
    category: "Leadership",
    categoryColor: "bg-purple-500/10 text-purple-400"
  }
];

export default function Writing() {
  return (
    <section id="writing" className="py-24 bg-slate-900/30">
      <div className="section-container">
        <div className="text-center mb-16">
          <p className="section-heading">Knowledge Hub</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Writing & Learnings
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          {articles.map((article, index) => (
            <article
              key={index}
              className="group border-b border-slate-800 last:border-b-0"
            >
              <a
                href="#"
                className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 py-6 hover:bg-slate-800/30 -mx-4 px-4 rounded-lg transition-colors"
              >
                <span className="text-slate-500 text-sm font-mono shrink-0">
                  {article.date}
                </span>

                <h3 className="flex-1 text-slate-200 font-medium group-hover:text-cyan-400 transition-colors">
                  {article.title}
                </h3>

                <span className={`inline-flex items-center px-3 py-1 text-xs font-medium rounded-full shrink-0 ${article.categoryColor}`}>
                  {article.category}
                </span>

                <svg
                  className="w-5 h-5 text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all shrink-0 hidden sm:block"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="#" className="btn-secondary">
            View all articles
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
