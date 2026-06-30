import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CRM Corporate Module",
  description: "Internal sales pipeline management",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased min-h-screen flex flex-col">
        <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <span className="text-xl font-bold tracking-tight text-indigo-600">⚡ CoreCRM</span>
              <nav className="flex space-x-6 text-sm font-medium text-slate-600">
                <a href="/" className="hover:text-indigo-600 transition">Dashboard</a>
                <a href="/opportunities" className="hover:text-indigo-600 transition">Opportunities</a>
              </nav>
            </div>
            <a 
              href="/opportunities/new" 
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition shadow-sm"
            >
              + New Deal
            </a>
          </div>
        </header>
        <main className="flex-1 max-w-7xl w-full mx-auto p-6">
          {children}
        </main>
      </body>
    </html>
  );
}