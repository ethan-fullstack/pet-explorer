// import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
        <header className="border-b border-gray-200 bg-white">
          <div className="wrapper flex items-center justify-between py-4">
            <h1 className="text-xl font-semibold text-gray-800">
              🐾 Pet Explorer
            </h1>
            <nav className="flex gap-4 text-sm text-gray-600">
              <Link href="/" className="hover:text-gray-800 transition-colors">
                Home
              </Link>
              <Link
                href="/dogs"
                className="hover:text-gray-800 transition-colors"
              >
                Dogs
              </Link>
              <Link
                href="/random"
                className="hover:text-gray-800 transition-colors"
              >
                Random
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1 wrapper py-10">{children}</main>

        <footer className="border-t border-gray-200 bg-white py-6 text-center text-sm text-gray-500">
          <p>
            Built with ❤️ using{" "}
            <a
              href="https://nextjs.org"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-gray-700 transition-colors"
            >
              Next.js
            </a>
            <span> and </span>
            <a
              href="https://tailwindcss.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-gray-700 transition-colors"
            >
              Tailwind CSS
            </a>
            <span> and </span>
            <a
              href="https://dog.ceo/dog-api/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-gray-700 transition-colors"
            >
              Dog API
            </a>
          </p>
        </footer>
      </body>
    </html>
  );
}
