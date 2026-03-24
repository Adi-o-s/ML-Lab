export default function Hero() {
  return (
    <section id="about" className="pt-24 pb-20 sm:pt-32 sm:pb-28">
      <div className="section-container">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-accent-50 text-accent-700 text-xs font-semibold rounded-full mb-6 animate-fade-in">
            <span className="w-2 h-2 bg-accent-500 rounded-full animate-pulse-slow" />
            Available for opportunities
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight animate-slide-up">
            Building Intelligent
            <br />
            <span className="text-gradient">ML Solutions</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-lg sm:text-xl text-gray-500 leading-relaxed max-w-2xl animate-slide-up" style={{ animationDelay: '0.15s' }}>
            I'm an IT engineering student passionate about <strong className="text-gray-700">Machine Learning</strong> and{' '}
            <strong className="text-gray-700">software development</strong>. I love turning complex data problems
            into practical, user-friendly AI tools that make a real difference.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-wrap gap-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <a href="#models" className="btn-primary text-base">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Try My Models
            </a>
            <a href="#contact" className="btn-secondary text-base">
              Contact Us
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-md animate-slide-up" style={{ animationDelay: '0.45s' }}>
            {[
              { value: '5+', label: 'ML Projects' },
              { value: '3+', label: 'Languages' },
              { value: '1K+', label: 'Lines of Code' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl sm:text-3xl font-bold text-gradient">{stat.value}</div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
