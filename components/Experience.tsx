const experiences = [
  {
    role: 'Senior Frontend Developer',
    company: 'TechCorp Inc.',
    period: '2022 – Present',
    description:
      'Leading the frontend team in building a next-generation SaaS platform. Architected a micro-frontend system that improved deployment speed by 60%.',
    technologies: ['React', 'TypeScript', 'GraphQL', 'Tailwind CSS'],
  },
  {
    role: 'Full-Stack Developer',
    company: 'StartupLab',
    period: '2020 – 2022',
    description:
      'Built and maintained multiple client projects from concept to deployment. Implemented CI/CD pipelines and improved test coverage to 90%.',
    technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'Docker'],
  },
  {
    role: 'Junior Developer',
    company: 'WebAgency Co.',
    period: '2019 – 2020',
    description:
      'Developed responsive websites and e-commerce solutions for small businesses. Collaborated with designers to translate mockups into pixel-perfect implementations.',
    technologies: ['React', 'Vue.js', 'SASS', 'WordPress'],
  },
];

const education = [
  {
    degree: 'B.Sc. Computer Science',
    school: 'University of Technology',
    period: '2015 – 2019',
    description: 'Graduated with honors. Focused on software engineering, algorithms, and web technologies.',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-surface/50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-accent font-mono text-sm">// career journey</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2">
            Work <span className="text-gradient">Experience</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-white/10" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.company}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-accent rounded-full -translate-x-1/2 mt-8 z-10 ring-4 ring-primary" />

                {/* Card */}
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'} ml-16 md:ml-0`}>
                  <div className="glass rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-accent font-mono text-xs">{exp.period}</span>
                    </div>
                    <h3 className="text-lg font-bold">{exp.role}</h3>
                    <p className="text-accent-light text-sm mb-3">{exp.company}</p>
                    <p className="text-muted text-sm leading-relaxed mb-4">{exp.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span key={tech} className="bg-accent/10 text-accent text-xs px-3 py-1 rounded-full">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Spacer */}
                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mt-24">
          <h3 className="text-2xl font-bold text-center mb-10">
            🎓 <span className="text-gradient">Education</span>
          </h3>
          {education.map((edu) => (
            <div key={edu.school} className="glass rounded-2xl p-6 max-w-xl mx-auto">
              <span className="text-accent font-mono text-xs">{edu.period}</span>
              <h4 className="text-lg font-bold mt-1">{edu.degree}</h4>
              <p className="text-accent-light text-sm">{edu.school}</p>
              <p className="text-muted text-sm leading-relaxed mt-3">{edu.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
