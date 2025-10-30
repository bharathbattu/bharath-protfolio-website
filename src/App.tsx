import React, { useEffect } from 'react';
import Header from './components/portfolio/Header';
import Hero from './components/portfolio/Hero';
import About from './components/portfolio/About';
import Skills from './components/portfolio/Skills';
import Projects from './components/portfolio/Projects';
import Contact from './components/portfolio/Contact';
import Footer from './components/portfolio/Footer';
import './App.css'

function App() {
  useEffect(() => {
    // Remove any floating ball elements that might be dynamically injected
    const removeFloatingElements = () => {
      const floatingElements = [
        'minimax-floating-ball',
        'floating-ball',
        'minimax-float',
        'floating-element'
      ];

      floatingElements.forEach(elementId => {
        const element = document.getElementById(elementId);
        if (element) {
          console.log(`Removing dynamically injected element: ${elementId}`);
          element.remove();
        }
      });

      // Also check for any elements with classes related to floating
      const floatingElementsByClass = document.querySelectorAll('[class*="floating"][class*="ball"], [class*="floating"][class*="minimax"]');
      floatingElementsByClass.forEach(element => {
        console.log('Removing floating element by class:', element);
        element.remove();
      });
    };

    // Remove immediately
    removeFloatingElements();

    // Set up a MutationObserver to watch for dynamically added elements
    const observer = new MutationObserver((mutations) => {
      let shouldCheck = false;
      mutations.forEach((mutation) => {
        if (mutation.type === 'childList') {
          mutation.addedNodes.forEach((node) => {
            if (node.nodeType === Node.ELEMENT_NODE) {
              const element = node as Element;
              // Check if the added element or any of its children match our criteria
              if (element.id && (element.id.includes('floating') || element.id.includes('minimax'))) {
                shouldCheck = true;
              }
              // Check children
              const matchingChildren = element.querySelectorAll ? element.querySelectorAll('[id*="floating"], [id*="minimax"], [class*="floating"]') : [];
              if (matchingChildren.length > 0) {
                shouldCheck = true;
              }
            }
          });
        }
      });
      if (shouldCheck) {
        removeFloatingElements();
      }
    });

    // Start observing
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    // Also run periodically as a fallback
    const interval = setInterval(removeFloatingElements, 1000);

    // Cleanup
    return () => {
      observer.disconnect();
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="App">
      <Header />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
