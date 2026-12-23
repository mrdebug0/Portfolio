import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSkills from './components/AboutSkills';
import AISystemsLab from './components/AISystemsLab';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen text-[#F4EDE0]">
      {/* Fixed Full-Page Navy + Coral + Cream Fluted-Glass Backdrop */}
      <div aria-hidden="true" className="global-navy-canvas pointer-events-none fixed inset-0 z-0" />
      <div aria-hidden="true" className="fluted-glass-overlay pointer-events-none fixed inset-0 z-0" />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <AboutSkills />
          <AISystemsLab />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
