import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-3xl w-full text-center space-y-8">
        {/* Header */}
        <header className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Fuel Receipt Manager
          </h1>
        </header>

        {/* Hero Section */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-800">
            Manage Your Daily Fuel Expenses Easily
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Transform your fuel receipts into organized Excel reports in seconds. 
            Save time and track your expenses effortlessly.
          </p>
          
          {/* CTA Button */}
          <Link 
            href="/receipt"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg shadow-lg transition-colors duration-200 text-lg"
          >
            Create Your Today's Excel Sheet
          </Link>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-sm text-gray-500">
          <p>Need help? <a href="mailto:support@example.com" className="text-blue-600 hover:underline">Contact Support</a></p>
        </footer>
      </div>
    </main>
  );
}