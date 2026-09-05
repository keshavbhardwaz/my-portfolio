export default function Footer() {
  return (
    <footer className="py-12 border-t border-slate-800">
      <div className="section-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 flex items-center justify-center bg-slate-800 text-cyan-400 font-bold rounded-md text-sm">
              KB
            </span>
            <span className="text-slate-400 text-sm">
              Keshav Bhardwaj · Platform Support Engineer
            </span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="mailto:keshavbhardwaj1194@gmail.com"
              className="text-slate-500 hover:text-cyan-400 transition-colors text-sm"
            >
              Email
            </a>
            <a
              href="tel:+917404226206"
              className="text-slate-500 hover:text-cyan-400 transition-colors text-sm"
            >
              +91-7404226206
            </a>
            <a
              href="https://www.linkedin.com/in/keshavbhardwaj/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-cyan-400 transition-colors text-sm"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-800/50 text-center">
          <p className="text-slate-600 text-sm">
            Built with React & Tailwind CSS · Hisar, India
          </p>
        </div>
      </div>
    </footer>
  );
}
