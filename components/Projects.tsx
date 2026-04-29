'use client';

import { useState } from 'react';

const filters = ['All', 'Web App', 'Mobile', 'Open Source'];

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-featured online store with payment processing, inventory management, and admin dashboard.',
    tags: ['Next.js', 'Stripe', 'PostgreSQL', 'Tailwind'],
    category: 'Web App',
    color: 'from-blue-500/20 to-cyan-500/20',
    link: '#',
  },
  {
    title: 'Project Management Tool',
    description: 'Collaborative task management application with real-time updates, Kanban boards, and team analytics.',
    tags: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
    category: 'Web App',
    color: 'from-purple-500/20 to-pink-500/20',
    link: '#',
  },
  {
    title: 'Fitness Tracker',
    description: 'Mobile-first fitness application with workout tracking, progress charts, and social features.',
    tags: ['React Native', 'Firebase', 'D3.js'],
    category: 'Mobile',
    color: 'from-green-500/20 to-emerald-500/20',
    link: '#',
  },
  {
    title: 'UI Component Library',
    description: 'A comprehensive, accessible React component library with 50+ components and full documentation.',
    tags: ['React', 'TypeScript', 'Storybook', 'Jest'],
    category: 'Open Source',
    color: 'from-orange-500/20 to-yellow-500/20',
    link: '#',
  },
  {
    title: 'AI Content Generator',
    description: 'AI-powered content creation tool with templates, SEO optimization, and multi-language support.',
    tags: ['Next.js', 'OpenAI', 'Prisma', 'Tailwind'],
    category: 'Web App',
    color: 'from-indigo-500/20 to-violet-500/20',
    link: '#',
  },
  {
    title: 'CLI Dev Tools',
    description: 'A collection of command-line tools for developers, including scaffolding, linting, and code generation.',
    tags: ['Node.js', 'TypeScript', 'Commander'],
    category: 'Open Source',
    color: 'from-red-500/20 to-rose-500/20',
    link: '#',
  },
];

export default function Projects() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-accent font-mono text-sm">// featured work</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2">
            My <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted mt-4 max-w-xl mx-auto">
            A selection of projects I&apos;ve worked on recently
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                active === f
                  ? 'bg-accent text-white'
                  : 'glass text-muted hover:text-white hover:bg-white/10'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((project) => (
            <a
              key={project.title}
              href={project.link}
              className="group glass rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Card header / visual */}
              <div className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center`}>
                <div className="glass px-6 py-3 rounded-xl group-hover:scale-105 transition-transform duration-300">
                  <span className="font-mono text-sm text-white">{project.title}</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold mb-2 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-white/5 text-muted text-xs px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
