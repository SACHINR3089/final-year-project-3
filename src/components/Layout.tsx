import { Link, useLocation } from 'react-router-dom';
import { Scale } from 'lucide-react';

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2">
              <Scale className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-semibold text-gray-900">
                Smart Legal Assistance
              </span>
            </Link>

            <nav className="flex space-x-8">
              <Link
                to="/"
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  isActive('/')
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Home
              </Link>
              <Link
                to="/about"
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  isActive('/about')
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                About
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-grow">{children}</main>

      <footer className="bg-gray-900 text-white mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-3">
                Smart Legal Assistance Framework
              </h3>
              <p className="text-gray-400 text-sm">
                Enhancing legal awareness and access to justice through
                technology-driven solutions.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3">Academic Project</h3>
              <p className="text-gray-400 text-sm">
                Developed as part of academic research to democratize legal
                information and assistance.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3">Contact</h3>
              <p className="text-gray-400 text-sm">
                Email: contact@legalassistance.edu.in
              </p>
              <p className="text-gray-400 text-sm mt-2">
                Research Institution
              </p>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-800 text-center">
            <p className="text-gray-400 text-sm">
              &copy; 2024 Smart Legal Assistance Framework. Academic Prototype.
              All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
