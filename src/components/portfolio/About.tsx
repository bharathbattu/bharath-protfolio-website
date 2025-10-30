import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative z-10">
              <img
                src="/bharath-profile.jpg"
                alt="Bharath Profile"
                className="w-full max-w-md mx-auto rounded-2xl shadow-xl"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-primary-500/20 to-secondary-500/20 rounded-full animate-pulse"></div>
            <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-gradient-to-br from-secondary-500/30 to-primary-500/30 rounded-full animate-pulse animation-delay-1000"></div>
            <div className="absolute top-1/2 -right-8 w-12 h-12 bg-ai_ml-accent_neural/20 rounded-full animate-pulse animation-delay-2000"></div>
          </div>

          {/* Content */}
          <div className="space-y-8 order-1 lg:order-2">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                About <span className="text-primary-600">Bharath</span>
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 rounded"></div>
            </div>

            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                Welcome to my AI journey! I'm <span className="text-primary-600 font-semibold">Battu Bharath Kumar</span>, an enthusiastic AI developer and DevOps learner based in Vijayawada, Andhra Pradesh. 
                My passion lies in building real-world technological solutions using Python and Java, with a special focus on 
                artificial intelligence and machine learning.
              </p>
              
              <p>
                <strong>Current Focus:</strong> AI, ML & Small Business AI Solutions<br/>
                <strong>Learning Journey:</strong> LLMs, Prompt Engineering, AI Agents, Cloud DevOps, AI Automation<br/>
                <strong>Collaboration:</strong> Tech-driven Startups, Product Building, AI Consulting<br/>
                <strong>Expertise:</strong> Python, AI APIs, Java, DevOps, Automation, Business Strategy
              </p>

              <p>
                I thrive at the intersection of technology, artificial intelligence, and business - from developing AI-powered chatbots 
                to designing motion-sensing digital displays. Every tech problem I encounter is viewed as a startup opportunity waiting to happen!
              </p>

              <p className="bg-gradient-to-r from-primary-50 to-secondary-50 p-4 rounded-lg border-l-4 border-primary-500">
                <strong className="text-primary-600">My Philosophy:</strong> <em>'I believe in building products that not only run on code, but also run businesses.'</em>
              </p>
            </div>

            {/* Education & Goals */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-l-4 border-primary-500">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 ml-3">Education</h3>
                </div>
                <p className="text-gray-600">
                  Bachelor of Computer Science<br />
                  <span className="text-sm text-gray-500">Specializing in AI/ML</span><br />
                  <span className="text-sm text-gray-500">Expected 2026</span>
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-l-4 border-secondary-500">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-secondary-100 to-secondary-200 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 ml-3">Focus</h3>
                </div>
                <p className="text-gray-600">
                  AI/ML Engineering<br />
                  <span className="text-sm text-gray-500">Building intelligent solutions</span>
                </p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-8 pt-4">
              <div className="text-center group">
                <div className="text-4xl font-bold bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">15+</div>
                <div className="text-sm text-gray-600 font-medium">AI/ML Projects</div>
              </div>
              <div className="text-center group">
                <div className="text-4xl font-bold bg-gradient-to-r from-secondary-500 to-primary-500 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">3+</div>
                <div className="text-sm text-gray-600 font-medium">Years Learning AI</div>
              </div>
              <div className="text-center group">
                <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">10+</div>
                <div className="text-sm text-gray-600 font-medium">AI Technologies</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
