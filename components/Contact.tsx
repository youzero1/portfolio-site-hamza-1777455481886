'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-accent font-mono text-sm">// get in touch</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2">
            Let&apos;s Work <span className="text-gradient">Together</span>
          </h2>
          <p className="text-muted mt-4 max-w-xl mx-auto">
            Have a project in mind? I&apos;d love to hear about it. Send me a message and let&apos;s create something amazing.
          </p>
        </div>

        {/* Hire CTA Banner */}
        <div className="glass rounded-2xl p-8 mb-12 text-center bg-gradient-to-r from-green-500/10 to-emerald-600/10 border-green-500/20">
          <h3 className="text-2xl font-bold mb-2">Ready to get started?</h3>
          <p className="text-muted mb-6">Book a 1-hour consultation session for just $25</p>
          <button
            onClick={() => router.push('/checkout')}
            className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white px-8 py-4 rounded-xl text-lg font-medium transition-all duration-200 hover:shadow-lg hover:shadow-green-500/25"
          >
            💼 Hire Me — $25
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact info */}
          <div className="space-y-8">
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center text-xl">
                  📧
                </div>
                <div>
                  <p className="text-sm text-muted">Email</p>
                  <p className="font-medium">alex@example.com</p>
                </div>
              </div>
            </div>

            <div className="glass rounded-2xl p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center text-xl">
                  📍
                </div>
                <div>
                  <p className="text-sm text-muted">Location</p>
                  <p className="font-medium">San Francisco, CA</p>
                </div>
              </div>
            </div>

            <div className="glass rounded-2xl p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center text-xl">
                  🔗
                </div>
                <div>
                  <p className="text-sm text-muted">Social</p>
                  <div className="flex gap-4 mt-1">
                    <a href="#" className="text-muted hover:text-accent transition-colors text-sm">GitHub</a>
                    <a href="#" className="text-muted hover:text-accent transition-colors text-sm">LinkedIn</a>
                    <a href="#" className="text-muted hover:text-accent transition-colors text-sm">Twitter</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass rounded-2xl p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center text-xl">
                  🟢
                </div>
                <div>
                  <p className="text-sm text-muted">Availability</p>
                  <p className="font-medium text-green-400">Available for freelance</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="glass rounded-2xl p-8">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                <p className="text-muted text-sm">Thank you for reaching out. I&apos;ll get back to you soon.</p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', message: '' });
                  }}
                  className="mt-6 text-accent hover:text-accent-light text-sm font-medium transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-muted mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-muted mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-muted mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-accent hover:bg-accent-light text-white py-4 rounded-xl font-medium transition-all duration-200 hover:shadow-lg hover:shadow-accent/25"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
