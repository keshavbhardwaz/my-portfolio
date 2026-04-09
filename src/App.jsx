import { useState } from "react";
import { resumes } from "./data/resumes";
import ResumeView from "./components/ResumeView";
import "./App.css";

const tabs = [
  { id: "support", label: "Platform Support", short: "Support Eng." },
//  { id: "devops", label: "DevOps Engineer", short: "DevOps Eng." },
//  { id: "devopsCareer", label: "Support → DevOps", short: "Career Shift" }
];

export default function App() {
  const [active, setActive] = useState("support");
  const resume = resumes[active];

  return (
    <div className="app">
      <header className="site-header">
        <div className="header-inner">
          <div className="header-name">
            <span className="name-kb">KB</span>
            <span className="name-full">Keshav Bhardwaj</span>
          </div>
          <nav className="tab-nav">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`tab-btn ${active === tab.id ? "active" : ""}`}
                style={active === tab.id ? { "--accent": resumes[tab.id].accentColor } : {}}
                onClick={() => setActive(tab.id)}
              >
                <span className="tab-label-full">{tab.label}</span>
                <span className="tab-label-short">{tab.short}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="main-content">
        <ResumeView key={active} resume={resume} />
      </main>

      <footer className="site-footer">
        <p>Keshav Bhardwaj · Platform Support & DevOps Engineer · Hisar, India</p>
      </footer>
    </div>
  );
}
