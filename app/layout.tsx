import './globals.css';

export const metadata = { title: 'RO TeleCare Lite', description: 'Consultații la distanță pentru zone rurale' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body>
        <header className="bg-indigo-700 text-white py-3">
          <div className="max-w-3xl mx-auto px-4 flex justify-between">
            <span className="font-bold">RO TeleCare</span>
            <a href="/book" className="bg-white text-indigo-700 px-3 py-1 rounded text-sm">Programează</a>
          </div>
        </header>
        <main className="max-w-3xl mx-auto px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
