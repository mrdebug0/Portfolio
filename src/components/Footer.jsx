import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm sm:flex-row sm:px-6 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-wider text-[#F4EDE0]/75">
          &copy; {new Date().getFullYear()} {PROFILE.name}. Built with React &amp; Tailwind
          CSS.
        </p>

        <a
          href="#top"
          className="glass-panel inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#FF6B5B]"
        >
          Back to top
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
