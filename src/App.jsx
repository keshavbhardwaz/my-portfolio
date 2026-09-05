import Header from './components/Header';
import Hero from './components/Hero';
import ExpertiseGrid from './components/ExpertiseGrid';
import Skills from './components/Skills';
import Timeline from './components/Timeline';
import Achievements from './components/Achievements';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Header />
      <main>
        <Hero />
        <ExpertiseGrid />
        <Skills />
        <Timeline />
        <Achievements />
      </main>
      <Footer />
    </div>
  );
}
