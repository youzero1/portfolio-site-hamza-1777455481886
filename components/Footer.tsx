export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-12 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-gradient">{'<Dev />'}</span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="text-muted hover:text-white transition-colors text-sm">
              GitHub
            </a>
            <a href="#" className="text-muted hover:text-white transition-colors text-sm">
              LinkedIn
            </a>
            <a href="#" className="text-muted hover:text-white transition-colors text-sm">
              Twitter
            </a>
            <a href="#" className="text-muted hover:text-white transition-colors text-sm">
              Blog
            </a>
          </div>

          <p className="text-muted text-sm">
            &copy; {year} Alex Chen. All rights reserved.
          </p>
        </div>

        <div className="mt-8 text-center">
          <p className="text-muted/50 text-xs font-mono">
            Designed & built with Next.js, TypeScript, and Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
