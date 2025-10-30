import React, { useState } from 'react';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'MCP TypeScript Template',
      description: 'A modern, production-ready TypeScript template for building Model Context Protocol (MCP) servers with HTTP transport, structured logging, and comprehensive tooling.',
      image: '/mcp-typescript-template.jpg',
      technologies: ['TypeScript', 'Express', 'Vite', 'Docker', 'Pino Logger', 'Zod', 'Vitest'],
      category: 'ai_ml',
      github: 'https://github.com/bharathbattu/my-first-mcp-server',
      demo: 'https://github.com/bharathbattu/my-first-mcp-server',
      features: ['Full TypeScript Support', 'HTTP Transport', 'Structured Logging', 'Docker Ready', 'Example Tools Included'],
      isAI: true
    },
    {
      id: 2,
      title: 'MCP Agent',
      description: 'A Node.js tool-calling agent that integrates with the Model Context Protocol (MCP) server and uses OpenRouter AI for intelligent conversation and tool execution.',
      image: '/mcp-agent.avif',
      technologies: ['Node.js', 'OpenRouter API', 'GPT-3.5-turbo', 'JSON-RPC 2.0', 'SSE'],
      category: 'ai_ml',
      github: 'https://github.com/bharathbattu/MCP_Agent',
      demo: 'https://github.com/bharathbattu/MCP_Agent',
      features: ['Interactive Conversations', 'Automatic Tool Detection', 'Session Management', 'CLI Interface'],
      isAI: true
    },
    {
      id: 3,
      title: 'CrewAI Market Research System',
      description: 'An intelligent multi-agent AI system built with CrewAI that performs automated market research and competitive analysis.',
      image: '/crewai-market-research.png',
      technologies: ['CrewAI', 'LangChain', 'OpenRouter', 'Llama 3.3 70B', 'Python'],
      category: 'ai_ml',
      github: 'https://github.com/bharathbattu/crewai_market_research',
      demo: 'https://github.com/bharathbattu/crewai_market_research',
      features: ['Multi-agent Collaboration', 'SWOT Analysis', 'Professional Reports', 'Market Trend Identification'],
      isAI: true
    },
    {
      id: 4,
      title: 'Elite Research Assistant',
      description: 'A sophisticated AI-powered research assistant built with LangChain, Mistral AI, and Streamlit for academic-quality research reports.',
      image: '/elite-research-assistant.avif',
      technologies: ['LangChain', 'Mistral AI', 'Streamlit', 'Google Search API', 'Wikipedia API'],
      category: 'ai_ml',
      github: 'https://github.com/bharathbattu/Elite_Research_Agent',
      demo: 'https://github.com/bharathbattu/Elite_Research_Agent',
      features: ['Multi-source Intelligence', 'Academic-quality Output', 'Export Capabilities', 'Research History'],
      isAI: true
    },
    {
      id: 5,
      title: 'Case Verify AI - Legal Consultation',
      description: 'An advanced AI-powered legal assistant for the Indian legal system that generates professional-grade legal consultation reports.',
      image: '/case-verify-ai.png',
      technologies: ['Python', 'Google Gemini AI', 'Streamlit', 'SQLite', 'Legal Database'],
      category: 'ai_ml',
      github: 'https://github.com/bharathbattu/Case_Verify_AI-Professional_Legal_Consultation-System',
      demo: 'https://github.com/bharathbattu/Case_Verify_AI-Professional_Legal_Consultation-System',
      features: ['60+ Case Types', 'Professional Consultation Reports', 'Limitation Calculator', 'Jurisdiction Guidance'],
      isAI: true
    },
    {
      id: 6,
      title: 'Shiftsquad AI Solutions Landing Page',
      description: 'Modern and responsive website built with React, TypeScript, and Tailwind CSS showcasing AI-powered business solutions.',
      image: '/shiftsquad-ai-solutions.jpg',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Shadcn UI', 'Vite'],
      category: 'web',
      github: 'https://github.com/bharathbattu/Shift_Squad_project',
      demo: 'https://github.com/bharathbattu/Shift_Squad_project',
      features: ['Modern Responsive Design', 'Interactive UI', 'Consultation Forms', 'Smooth Animations']
    },
    {
      id: 7,
      title: 'Hugging Face AI Models',
      description: 'AI model fine-tuning and RAG projects including custom language models and machine learning implementations.',
      image: '/huggingface-models.png',
      technologies: ['Hugging Face Transformers', 'Fine-tuning', 'RAG', 'PyTorch'],
      category: 'ai_ml',
      github: 'https://huggingface.co/Bharath02',
      demo: 'https://huggingface.co/Bharath02',
      features: ['Custom Model Training', 'Fine-tuning Expertise', 'RAG Implementations', 'AI Model Deployment'],
      isAI: true
    }
  ];

  const categories = [
    { id: 'all', name: 'All Projects', count: projects.length },
    { id: 'ai_ml', name: 'AI/ML Projects', count: projects.filter(p => p.category === 'ai_ml').length },
    { id: 'web', name: 'Web Development', count: projects.filter(p => p.category === 'web').length },
  ];

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            AI/ML <span className="text-primary-600">Projects</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Showcasing my expertise in artificial intelligence and machine learning, featuring cutting-edge projects that demonstrate technical depth and innovation.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 rounded mx-auto mt-4"></div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-lg transform scale-105'
                  : 'bg-white text-gray-700 hover:bg-primary-50 hover:text-primary-600 shadow-md hover:shadow-lg'
              } ${
                category.id === 'ai_ml' && selectedCategory !== 'ai_ml'
                  ? 'ring-2 ring-secondary-500/20'
                  : ''
              }`}
            >
              {category.name} ({category.count})
              {category.id === 'ai_ml' && (
                <span className="ml-2 text-xs bg-secondary-500 text-white px-2 py-1 rounded-full">
                  Featured
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group ${
                project.isAI ? 'ring-2 ring-secondary-500/20 bg-gradient-to-br from-primary-50/50 to-secondary-50/50' : ''
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden rounded-t-2xl">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
                
                {/* AI/ML Project Badge */}
                {project.isAI && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-gradient-to-r from-secondary-500 to-primary-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                      AI/ML Project
                    </span>
                  </div>
                )}
                
                {/* Overlay buttons */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex space-x-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white text-gray-900 p-3 rounded-full hover:bg-gray-100 transition-colors shadow-lg"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-primary-600 text-white p-3 rounded-full hover:bg-primary-700 transition-colors shadow-lg"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Features */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Key Features:</h4>
                  <div className="flex flex-wrap gap-1">
                    {project.features.slice(0, 2).map((feature, index) => (
                      <span
                        key={index}
                        className={`text-xs px-2 py-1 rounded ${
                          project.isAI 
                            ? 'bg-secondary-100 text-secondary-800'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Technologies:</h4>
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="text-xs bg-primary-100 text-primary-800 px-2 py-1 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="flex space-x-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium"
                  >
                    View Code →
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 transition-colors text-sm font-medium"
                  >
                    Live Demo →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-lg text-gray-600 mb-6">
            Interested in exploring more AI/ML projects and collaborations?
          </p>
          <a
            href="https://github.com/bharathbattu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-lg hover:from-primary-600 hover:to-secondary-600 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            Explore AI Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
