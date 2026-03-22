/**
 * App.jsx - Root Application Component
 * Composes all sections in order and runs the scroll reveal hook
 * so every element with `reveal` class animates on scroll.
 */
import useScrollReveal from './hooks/useScrollReveal';

import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Experience from './components/Experience/Experience';
import Fitness from './components/Fitness/Fitness';
import Projects from './components/Projects/Projects';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

import './styles/global.css';

const App = () => {
  // Initialize scroll reveal on mount — handles all `.reveal` elements globally
  useScrollReveal();

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Fitness />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  );
};

export default App;
