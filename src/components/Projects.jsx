const projects = [
  {
    title: 'Drowsiness Detection System',
    description:
      'Real-time driver drowsiness detection using CNN and facial landmark analysis with live camera input and audio alerts.',
    techStack: ['Python', 'OpenCV', 'TensorFlow', 'Pygame'],
    github: '#',
    color: 'from-violet-500 to-purple-600',
  },
  {
    title: 'ATS Resume Screener',
    description:
      'ML-powered Applicant Tracking System that uses NLP to parse, rank, and score resumes against job descriptions.',
    techStack: ['Python', 'scikit-learn', 'spaCy', 'Flask'],
    github: '#',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Sentiment Analysis Engine',
    description:
      'Twitter sentiment analysis pipeline using BERT-based transformers for real-time social media monitoring.',
    techStack: ['Python', 'PyTorch', 'HuggingFace', 'FastAPI'],
    github: '#',
    color: 'from-orange-400 to-rose-500',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 bg-accent-50 text-accent-700 text-xs font-semibold rounded-full mb-4">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Other Projects
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            A selection of projects exploring different areas of machine learning
            and software development.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="card group overflow-hidden flex flex-col"
            >
              {/* Gradient Header */}
              <div className={`h-40 bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                <div className="absolute inset-0 opacity-20">
                  <svg className="w-full h-full" viewBox="0 0 400 200">
                    <defs>
                      <pattern id={`grid-${project.title}`} width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill={`url(#grid-${project.title})`} />
                  </svg>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center
                                  group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-accent-600 transition-colors duration-200">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-gray-500 leading-relaxed flex-1">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-medium px-2.5 py-1 bg-gray-100 text-gray-600 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* GitHub Link */}
                <a
                  href={project.github}
                  className="mt-5 inline-flex items-center text-sm font-semibold text-accent-600 hover:text-accent-700
                             group/link transition-colors duration-200"
                >
                  View on GitHub
                  <svg
                    className="w-4 h-4 ml-1.5 group-hover/link:translate-x-1 transition-transform duration-200"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
