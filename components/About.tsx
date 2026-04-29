export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image / Visual */}
          <div className="relative">
            <div className="aspect-square rounded-2xl glass p-8 flex items-center justify-center">
              <div className="w-full h-full rounded-xl bg-gradient-to-br from-accent/30 to-purple-500/30 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-8xl mb-4">👨‍💻</div>
                  <p className="text-muted font-mono text-sm">Always learning, always building</p>
                </div>
              </div>
            </div>
            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 glass px-4 py-2 rounded-xl">
              <span className="text-sm font-medium">🎨 UI/UX</span>
            </div>
            <div className="absolute -bottom-4 -left-4 glass px-4 py-2 rounded-xl">
              <span className="text-sm font-medium">⚡ Performance</span>
            </div>
          </div>

          {/* Text */}
          <div>
            <span className="text-accent font-mono text-sm">// about me</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6">
              Passionate about crafting{' '}
              <span className="text-gradient">digital experiences</span>
            </h2>
            <div className="space-y-4 text-muted leading-relaxed">
              <p>
                I&apos;m a full-stack developer with over 5 years of experience building web applications
                that solve real-world problems. I specialize in React, Next.js, TypeScript, and Node.js.
              </p>
              <p>
                My passion lies in creating intuitive user interfaces backed by robust, scalable systems.
                I believe great software comes from the intersection of clean code, thoughtful design,
                and empathy for the end user.
              </p>
              <p>
                When I&apos;m not coding, you can find me exploring new technologies, contributing to
                open-source projects, or writing technical articles to share knowledge with the community.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {['Problem Solver', 'Team Player', 'Open Source Contributor', 'Lifelong Learner'].map((tag) => (
                <span key={tag} className="glass px-4 py-2 rounded-lg text-sm text-muted">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
