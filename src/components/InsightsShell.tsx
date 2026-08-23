import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { footer, header, site } from '@/content';

interface InsightsShellProps {
  children: ReactNode;
}

export function InsightsShell({ children }: InsightsShellProps) {
  const year = new Date().getFullYear();

  return (
    <div className="min-h-[100svh] bg-[#0A0A0A] text-[#E8E8E8]">
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[#0A0A0A]/75 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 md:px-8 py-4 flex items-center justify-between">
          <Link
            to="/"
            className="text-base font-semibold tracking-tight text-[#E8E8E8] hover:text-accent transition-colors duration-200"
          >
            {header.wordmark}
          </Link>
          <nav className="flex items-center gap-6">
            <Link
              to="/insights"
              className="text-sm text-[#A0A0A0] hover:text-[#E8E8E8] transition-colors duration-200"
            >
              Insights
            </Link>
            <Link
              to="/"
              className="text-sm text-[#A0A0A0] hover:text-[#E8E8E8] transition-colors duration-200"
            >
              Home
            </Link>
          </nav>
        </div>
      </header>

      <main>{children}</main>

      <footer className="bg-[#0A0A0A] border-t border-[#1F1F1F]">
        <div className="max-w-6xl mx-auto px-6 md:px-8 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <p className="text-xs text-[#6B6B6B]">
              &copy; {year} {footer.copyrightLabel} — {site.location}
            </p>
            <a
              href={`mailto:${site.email}`}
              className="text-xs text-[#6B6B6B] hover:text-accent transition-colors duration-200"
            >
              {site.email}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default InsightsShell;
