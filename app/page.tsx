import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <section className="text-center space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold text-gray-600">
          Welcome to <span className="text-blue-600">Pet Explorer 🐶</span>
        </h1>
        <p className="text-gray-600">
          Discover dogs breeds, see random dog images, and find your new best
          friend!
        </p>
      </div>
      <div className="flex justify-center gap-4">
        <Link
          className="px-5 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-800 transition-colors"
          href="/dogs"
        >
          View Breeds
        </Link>
        <Link
          className="px-5 py-3 bg-gray-100 text-gray-800 rounded-md hover:bg-gray-400 transition-colors"
          href="/dogs"
        >
          View Breeds
        </Link>
      </div>
      <div className="max-w-2xl mx-auto text-left bg-white p-6 rounded-lg shadow-md border border-gray-100">
        <h2 className="text-lg font-semibold mb-2 text-gray-400">
          What you'll learn here
        </h2>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>
            How <code>fetch()</code> works in Next.js Server Components
          </li>
          <li>Differences between SSR, SSG and CSR</li>
          <li>
            How to handle loading and error states with <code>loading.tsx</code>
          </li>
          <li>How to use caching and revalidation effectively.</li>
          <li>How to type API responses using TypeScript</li>
        </ul>
      </div>
    </section>
  );
}
