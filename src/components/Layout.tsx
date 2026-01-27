import { type ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-sky-200 via-sky-100 to-yellow-50 relative overflow-hidden">
      {/* Background Clouds */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-16 bg-white rounded-full"></div>
        <div className="absolute top-20 right-20 w-24 h-12 bg-white rounded-full"></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-20 bg-white rounded-full"></div>
        <div className="absolute top-1/3 right-10 w-28 h-14 bg-white rounded-full"></div>
      </div>

      <main className="flex-1 flex items-center justify-center px-4 py-8 relative z-10">
        <div className="w-full max-w-4xl mx-auto">
          {children}
        </div>
      </main>
      <footer className="bg-gray-100 border-t border-gray-200 py-6 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-600 text-sm">
            Made with ❤️ by an AI assistant using React, TypeScript, and the Simpsons API
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Character data provided by The Simpsons Wiki via the Simpsons API
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;