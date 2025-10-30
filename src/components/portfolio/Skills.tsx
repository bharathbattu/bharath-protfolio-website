import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      description: 'Core languages for full-stack development',
      gradient: 'from-blue-500 to-purple-600',
      skills: [
        { name: 'Python', level: 90, icon: '🐍' },
        { name: 'Java', level: 85, icon: '☕' },
        { name: 'JavaScript', level: 80, icon: '🟨' },
        { name: 'TypeScript', level: 85, icon: '🔵' },
        { name: 'Bash', level: 75, icon: '💻' },
      ]
    },
    {
      title: 'AI/ML Stack',
      description: 'Building intelligent systems with cutting-edge AI',
      gradient: 'from-blue-100 to-blue-200',
      accentColor: 'blue-500',
      isAISection: true,
      skills: [
        { name: 'OpenAI APIs', level: 85, icon: '🤖' },
        { name: 'LangChain', level: 80, icon: '🔗' },
        { name: 'scikit-learn', level: 80, icon: '📊' },
        { name: 'TensorFlow', level: 75, icon: '🧠' },
        { name: 'Hugging Face', level: 75, icon: '💙' },
        { name: 'RAG Systems', level: 70, icon: '🔍' },
      ]
    },
    {
      title: 'Web & Backend Development',
      description: 'Scalable server-side solutions and APIs',
      gradient: 'from-green-500 to-teal-600',
      skills: [
        { name: 'React', level: 80, icon: '⚛️' },
        { name: 'Flask', level: 85, icon: '🏺' },
        { name: 'FastAPI', level: 80, icon: '⚡' },
        { name: 'Node.js', level: 75, icon: '🟢' },
        { name: 'Express.js', level: 75, icon: '🚀' },
      ]
    },
    {
      title: 'DevOps & Infrastructure',
      description: 'Modern deployment and cloud technologies',
      gradient: 'from-orange-500 to-red-600',
      skills: [
        { name: 'Git', level: 90, icon: '🔧' },
        { name: 'Linux', level: 85, icon: '🐧' },
        { name: 'Docker', level: 80, icon: '🐳' },
        { name: 'Firebase', level: 75, icon: '🔥' },
        { name: 'AWS', level: 70, icon: '☁️' },
        { name: 'GCP', level: 65, icon: '🌐' },
      ]
    }
  ];

  const getSkillColor = (level: number) => {
    if (level >= 80) return 'bg-green-500';
    if (level >= 60) return 'bg-blue-500';
    return 'bg-yellow-500';
  };

  return (
    <section id="skills" className="py-20 bg-white">
      {/* Debug Test */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            My <span className="text-blue-600">Skills</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive overview of my technical skills and expertise across different domains of software development.
          </p>
          <div className="w-24 h-1 bg-blue-600 rounded mx-auto mt-4"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Skills Categories */}
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className={`group relative overflow-hidden bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
              category.isAISection ? 'ring-2 ring-blue-500 border-blue-200' : ''
            }`}>
              {/* Gradient Header */}
              <div className={`bg-gradient-to-r ${category.gradient} p-6 text-white relative ${
                category.isAISection ? 'border-b-2 border-blue-300' : ''
              }`}>
                <div className="absolute inset-0 bg-black opacity-10"></div>
                <div className="relative z-10">
                  <h3 className={`text-2xl font-bold mb-2 ${
                    category.isAISection ? 'text-gray-800' : 'text-white'
                  }`}>
                    {category.title}
                  </h3>
                  <p className={`text-sm opacity-90 ${
                    category.isAISection ? 'text-gray-700' : 'text-white'
                  }`}>
                    {category.description}
                  </p>
                </div>
                {/* Decorative circles */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-white opacity-10 rounded-full"></div>
                <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-white opacity-5 rounded-full"></div>
                {/* AI-specific decorative elements */}
                {category.isAISection && (
                  <>
                    <div className="absolute -top-2 -left-2 w-4 h-4 bg-blue-500 rounded-full animate-pulse"></div>
                    <div className="absolute top-8 -right-2 w-3 h-3 bg-blue-400 rounded-full animate-pulse delay-300"></div>
                    <div className="absolute bottom-4 -left-4 w-2 h-2 bg-blue-600 rounded-full animate-pulse delay-700"></div>
                  </>
                )}
              </div>
              
              {/* Skills Content */}
              <div className={`p-6 space-y-5 ${
                category.isAISection ? 'bg-gradient-to-br from-blue-50 to-blue-100' : ''
              }`}>
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="group/skill">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 ${
                          category.isAISection 
                            ? 'bg-gradient-to-br from-blue-100 to-blue-200 group-hover/skill:bg-blue-500 group-hover/skill:text-white group-hover/skill:scale-110' 
                            : 'bg-gray-100 group-hover/skill:scale-110'
                        }`}>
                          <span className={`text-xl transition-colors duration-300 ${
                            category.isAISection 
                              ? 'text-blue-600 group-hover/skill:text-white' 
                              : 'text-gray-700'
                          }`}>{skill.icon}</span>
                        </div>
                        <span className={`font-semibold transition-colors duration-300 ${
                          category.isAISection 
                            ? 'text-gray-800 group-hover/skill:text-blue-600' 
                            : 'text-gray-800'
                        }`}>{skill.name}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`text-sm font-medium transition-colors duration-300 ${
                          category.isAISection 
                            ? 'text-blue-600' 
                            : 'text-gray-600'
                        }`}>{skill.level}%</span>
                        <div className={`w-3 h-3 rounded-full transition-all duration-300 ${
                          category.isAISection 
                            ? getSkillColor(skill.level) + ' group-hover/skill:shadow-lg group-hover/skill:scale-125' 
                            : getSkillColor(skill.level)
                        }`}></div>
                      </div>
                    </div>
                    <div className={`w-full rounded-full h-2 overflow-hidden ${
                      category.isAISection ? 'bg-gradient-to-r from-blue-100 to-blue-200' : 'bg-gray-100'
                    }`}>
                      <div
                        className={`h-full rounded-full transition-all duration-1000 ease-out ${
                          category.isAISection 
                            ? getSkillColor(skill.level) + ' group-hover/skill:shadow-lg group-hover/skill:shadow-blue-500 group-hover/skill:scale-105' 
                            : getSkillColor(skill.level) + ' group-hover/skill:shadow-lg'
                        }`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Animated Tech Banner */}
        <div className="relative overflow-hidden bg-gradient-to-r from-gray-100 to-gray-200 rounded-2xl shadow-xl h-32 flex items-center">
          <div className="flex animate-scroll-left whitespace-nowrap">
            {/* First set of technologies */}
            <div className="flex items-center space-x-12 text-gray-800 text-xl font-bold">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="#E34F26">
                    <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"/>
                  </svg>
                </div>
                <span>HTML</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="#1572B6">
                    <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z"/>
                  </svg>
                </div>
                <span>CSS</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="#61DAFB">
                    <path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.36-.034-.47 0-.92.014-1.36.034.44-.572.895-1.096 1.36-1.564zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.099 2.21-.099zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.36.034.47 0 .92-.014 1.36-.034-.44.572-.895 1.095-1.36 1.56-.465-.467-.92-.992-1.36-1.56z"/>
                  </svg>
                </div>
                <span>REACT.JS</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="#3776AB">
                    <path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05L0 11.97l.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05 1.07.13zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z"/>
                  </svg>
                </div>
                <span>PYTHON</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="#2496ED">
                    <path d="M13.983 11.078c.69 0 1.107.091 1.442.358.335.266.419.69.419 1.318v.504h1.913v2.504c0 .859-.168 1.516-.676 2.133-.507.616-1.227.924-2.158.924-.335 0-.67-.055-1.005-.167a5.31 5.31 0 0 1-1.005-.475v1.651c.35.166.69.287 1.058.366.67.168 1.318.252 1.983.252zm-4.785.335c.59-.15 1.075-.425 1.393-.849.318-.424.502-1.018.502-1.807 0-.591-.127-1.067-.384-1.466-.257-.399-.617-.684-1.122-.88-.505-.195-1.084-.294-1.775-.294-.67 0-1.25.091-1.735.279-.485.187-.843.448-1.074.774-.232.327-.343.693-.343 1.132v2.043c0 .463.056.836.176 1.151.12.315.307.566.578.761.271.196.622.335 1.084.426.462.09 1.059.135 1.78.135zm-.686.784v-2.535c0-.135-.02-.232-.062-.304-.042-.072-.127-.107-.218-.107-.1 0-.215.026-.343.079-.13.054-.278.126-.465.222v3.171c.232.063.447.105.663.135.215.03.456.044.715.044zm7.889-.88c.176-.147.343-.276.502-.41.159-.134.303-.27.432-.408.335-.352.558-.789.69-1.314.135-.526.2-1.126.2-1.807v-4.404c0-.71-.135-1.257-.415-1.693-.28-.435-.686-.653-1.243-.653-.175 0-.366.021-.574.067-.207.046-.439.122-.679.215v1.65c.215-.151.463-.28.758-.383.295-.104.606-.159.929-.159.375 0 .648.135.846.39.199.255.311.607.311 1.083v.504h-.928v.503c0 .15.032.263.08.335.048.072.144.108.271.108.087 0 .199-.016.319-.056.12-.04.279-.103.479-.183z"/>
                  </svg>
                </div>
                <span>DOCKER</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="#336791">
                    <path d="M23.24 4.22c-.68-.36-1.48-.47-2.24-.31-.17.03-.34.08-.5.14C19.07 2.84 17.8 2 16.39 2c-1.42 0-2.69.84-4.13 2.05a10.7 10.7 0 0 0-.5-.14c-.76-.16-1.56-.05-2.24.31-.68.36-1.16.95-1.36 1.67-.2.72-.08 1.48.34 2.09.42.61 1.08.99 1.83 1.05v6.45c-.75.06-1.41.44-1.83 1.05-.42.61-.54 1.37-.34 2.09.2.72.68 1.31 1.36 1.67.39.21.82.31 1.26.31.33 0 .66-.06.98-.17.17-.06.34-.12.5-.19C9.7 21.16 10.97 22 12.39 22s2.69-.84 4.13-2.05c.16.07.33.13.5.19.32.11.65.17.98.17.44 0 .87-.1 1.26-.31.68-.36 1.16-.95 1.36-1.67.2-.72.08-1.48-.34-2.09-.42-.61-1.08-.99-1.83-1.05V8.74c.75-.06 1.41-.44 1.83-1.05.42-.61.54-1.37.34-2.09-.2-.72-.68-1.31-1.36-1.67z"/>
                  </svg>
                </div>
                <span>POSTGRESQL</span>
              </div>
            </div>
            {/* Duplicate set for seamless loop */}
            <div className="flex items-center space-x-12 text-neutral-800 text-xl font-bold ml-12">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="#E34F26">
                    <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"/>
                  </svg>
                </div>
                <span>HTML</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="#1572B6">
                    <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z"/>
                  </svg>
                </div>
                <span>CSS</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="#61DAFB">
                    <path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.36-.034-.47 0-.92.014-1.36.034.44-.572.895-1.096 1.36-1.564zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.099 2.21-.099zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.36.034.47 0 .92-.014 1.36-.034-.44.572-.895 1.095-1.36 1.56-.465-.467-.92-.992-1.36-1.56z"/>
                  </svg>
                </div>
                <span>REACT.JS</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="#3776AB">
                    <path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05L0 11.97l.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05 1.07.13zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z"/>
                  </svg>
                </div>
                <span>PYTHON</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="#2496ED">
                    <path d="M13.983 11.078c.69 0 1.107.091 1.442.358.335.266.419.69.419 1.318v.504h1.913v2.504c0 .859-.168 1.516-.676 2.133-.507.616-1.227.924-2.158.924-.335 0-.67-.055-1.005-.167a5.31 5.31 0 0 1-1.005-.475v1.651c.35.166.69.287 1.058.366.67.168 1.318.252 1.983.252zm-4.785.335c.59-.15 1.075-.425 1.393-.849.318-.424.502-1.018.502-1.807 0-.591-.127-1.067-.384-1.466-.257-.399-.617-.684-1.122-.88-.505-.195-1.084-.294-1.775-.294-.67 0-1.25.091-1.735.279-.485.187-.843.448-1.074.774-.232.327-.343.693-.343 1.132v2.043c0 .463.056.836.176 1.151.12.315.307.566.578.761.271.196.622.335 1.084.426.462.09 1.059.135 1.78.135zm-.686.784v-2.535c0-.135-.02-.232-.062-.304-.042-.072-.127-.107-.218-.107-.1 0-.215.026-.343.079-.13.054-.278.126-.465.222v3.171c.232.063.447.105.663.135.215.03.456.044.715.044zm7.889-.88c.176-.147.343-.276.502-.41.159-.134.303-.27.432-.408.335-.352.558-.789.69-1.314.135-.526.2-1.126.2-1.807v-4.404c0-.71-.135-1.257-.415-1.693-.28-.435-.686-.653-1.243-.653-.175 0-.366.021-.574.067-.207.046-.439.122-.679.215v1.65c.215-.151.463-.28.758-.383.295-.104.606-.159.929-.159.375 0 .648.135.846.39.199.255.311.607.311 1.083v.504h-.928v.503c0 .15.032.263.08.335.048.072.144.108.271.108.087 0 .199-.016.319-.056.12-.04.279-.103.479-.183z"/>
                  </svg>
                </div>
                <span>DOCKER</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="#336791">
                    <path d="M23.24 4.22c-.68-.36-1.48-.47-2.24-.31-.17.03-.34.08-.5.14C19.07 2.84 17.8 2 16.39 2c-1.42 0-2.69.84-4.13 2.05a10.7 10.7 0 0 0-.5-.14c-.76-.16-1.56-.05-2.24.31-.68.36-1.16.95-1.36 1.67-.2.72-.08 1.48.34 2.09.42.61 1.08.99 1.83 1.05v6.45c-.75.06-1.41.44-1.83 1.05-.42.61-.54 1.37-.34 2.09.2.72.68 1.31 1.36 1.67.39.21.82.31 1.26.31.33 0 .66-.06.98-.17.17-.06.34-.12.5-.19C9.7 21.16 10.97 22 12.39 22s2.69-.84 4.13-2.05c.16.07.33.13.5.19.32.11.65.17.98.17.44 0 .87-.1 1.26-.31.68-.36 1.16-.95 1.36-1.67.2-.72.08-1.48-.34-2.09-.42-.61-1.08-.99-1.83-1.05V8.74c.75-.06 1.41-.44 1.83-1.05.42-.61.54-1.37.34-2.09-.2-.72-.68-1.31-1.36-1.67z"/>
                  </svg>
                </div>
                <span>POSTGRESQL</span>
              </div>
            </div>
          </div>
        </div>

        {/* Certifications/Learning */}
        <div className="mt-16 text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-8">
            Continuous <span className="text-blue-600">Learning</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">🎓</div>
              <h4 className="font-semibold text-gray-900 mb-2">AI/ML Courses</h4>
              <p className="text-gray-600 text-sm">
                Specialized courses in Machine Learning, Deep Learning, and AI frameworks from top institutions.
              </p>
            </div>
            <div className="group bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">🏆</div>
              <h4 className="font-semibold text-gray-900 mb-2">AI Competitions</h4>
              <p className="text-gray-600 text-sm">
                Participating in ML competitions and hackathons to tackle real-world AI challenges.
              </p>
            </div>
            <div className="group bg-gradient-to-br from-purple-100/50 to-purple-200 p-6 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">🤝</div>
              <h4 className="font-semibold text-gray-900 mb-2">AI Communities</h4>
              <p className="text-gray-600 text-sm">
                Active contributor to AI/ML open-source projects and research communities.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
