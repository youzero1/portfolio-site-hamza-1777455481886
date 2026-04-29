import HireButton from './HireButton';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="inline-block glass px-4 py-2 rounded-full mb-8">
          <span className="text-sm text-muted font-mono">👋 Welcome to my portfolio</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6">
          Hi, I&apos;m{' '}
          <span className="text-gradient">Alex Chen</span>
        </h1>

        <p className="text-xl md:text-2xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
          A full-stack developer crafting beautiful, performant web applications
          with modern technologies.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#projects"
            className="bg-accent hover:bg-accent-light text-white px-8 py-4 rounded-xl text-lg font-medium transition-all duration-200 hover:shadow-lg hover:shadow-accent/25"
          >
            View My Work
          </a>
          <HireButton />
          <a
            href="#contact"
            className="glass hover:bg-white/10 text-white px-8 py-4 rounded-xl text-lg font-medium transition-all duration-200"
          >
            Get in Touch
          </a>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          <div>
            <div className="text-3xl md:text-4xl font-bold text-gradient">5+</div>
            <div className="text-sm text-muted mt-1">Years Exp.</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-gradient">50+</div>
            <div className="text-sm text-muted mt-1">Projects</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-gradient">30+</div>
            <div className="text-sm text-muted mt-1">Clients</div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
