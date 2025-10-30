import React from 'react';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: 'linear-gradient(135deg, rgba(0, 102, 255, 0.1) 0%, rgba(20, 184, 166, 0.1) 100%), url(/hero-background.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* AI-themed overlay with geometric pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 via-transparent to-secondary-500/20"></div>
      
      {/* Floating AI elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-2 h-2 bg-secondary-500/30 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-3 h-3 bg-primary-500/40 rounded-full animate-pulse animation-delay-1000"></div>
        <div className="absolute bottom-40 left-20 w-2 h-2 bg-ai_ml-accent_neural/30 rounded-full animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-20 right-10 w-4 h-4 bg-secondary-500/20 rounded-full animate-pulse animation-delay-3000"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="space-y-8">
          {/* Animated greeting */}
          <div className="space-y-6">
            <h2 className="text-xl sm:text-2xl text-secondary-600 font-medium animate-fade-in-up">
              Hello, I'm
            </h2>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-gray-900 animate-fade-in-up animation-delay-300">
              Bharath <span className="bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">Kumar</span>
            </h1>
            {/* Enhanced Professional Tagline */}
            <div className="text-xl sm:text-2xl lg:text-3xl text-gray-700 font-semibold animate-fade-in-up animation-delay-600 mt-6">
              <span className="bg-gradient-to-r from-primary-500/10 to-secondary-500/10 px-6 py-3 rounded-full">
                AI enthusiast | DevOps learner | Building real-world tech with Python & Java
              </span>
            </div>
          </div>

          {/* Enhanced Description */}
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animation-delay-900">
            Passionate developer and tech enthusiast who loves to create, learn, and share knowledge. I enjoy building at the 
            intersection of technology, <span className="text-primary-600 font-semibold">artificial intelligence</span>, and 
            business from developing AI-powered chatbots to designing motion-sensing digital displays. I thrive on turning 
            real-world problems into scalable tech products.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up animation-delay-1200">
            <button
              onClick={() => scrollToSection('projects')}
              className="group relative px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg font-semibold hover:from-primary-600 hover:to-primary-700 transform hover:scale-105 hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl overflow-hidden"
            >
              <span className="relative z-10 flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                Explore AI Projects
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-secondary-500 to-secondary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 border-2 border-primary-500 text-primary-600 rounded-lg font-semibold hover:bg-primary-500 hover:text-white transform hover:scale-105 hover:-translate-y-1 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Let's Collaborate
            </button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-8 animate-fade-in-up animation-delay-1500">
            <a
              href="https://github.com/bharathbattu"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 hover:border-primary-500 hover:bg-primary-50 transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <svg className="w-6 h-6 text-gray-700 group-hover:text-primary-600 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/battu-bharath-kumar/"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 hover:border-primary-500 hover:bg-primary-50 transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <svg className="w-6 h-6 text-gray-700 group-hover:text-primary-600 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a
              href="mailto:bk9761790@gmail.com"
              className="group p-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 hover:border-primary-500 hover:bg-primary-50 transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <svg className="w-6 h-6 text-gray-700 group-hover:text-primary-600 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Enhanced scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <button
            onClick={() => scrollToSection('about')}
            className="group flex flex-col items-center text-gray-600 hover:text-primary-600 transition-colors"
          >
            <span className="text-sm font-medium mb-2 opacity-0 group-hover:opacity-100 transition-opacity">Discover More</span>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
