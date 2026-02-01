import Link from 'next/link'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-bg-green to-white">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <nav className="flex justify-between items-center mb-16">
          <div className="text-2xl font-bold text-dark-green">
            HabitTracker
          </div>
          <Link
            href="/login"
            className="bg-primary-green text-white px-6 py-2 rounded-lg hover:bg-dark-green transition-colors"
          >
            Sign In
          </Link>
        </nav>

        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row items-center gap-12 mb-16">
          <div className="flex-1 space-y-6">
            <h1 className="text-5xl lg:text-6xl font-bold text-dark-green leading-tight">
              Tiny Changes,
              <br />
              <span className="text-primary-green">Remarkable Results</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-lg">
              Build lasting habits with our intuitive tracker. Monitor your progress,
              stay accountable, and transform your life one day at a time.
            </p>
            <div className="flex gap-4">
              <Link
                href="/login"
                className="bg-primary-green text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-dark-green transition-colors shadow-lg"
              >
                Get Started Free
              </Link>
            </div>
          </div>

          {/* Preview Image */}
          <div className="flex-1">
            <div className="bg-white rounded-2xl shadow-2xl p-6 border border-light-green">
              <div className="grid grid-cols-7 gap-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div key={day} className="text-center">
                    <div className="bg-primary-green text-white text-xs py-2 rounded-t-lg font-medium">
                      {day}
                    </div>
                    <div className="bg-gray-50 p-3 rounded-b-lg">
                      <div className="w-12 h-12 mx-auto rounded-full border-4 border-primary-green flex items-center justify-center text-sm font-bold text-gray-700">
                        {Math.floor(Math.random() * 40 + 60)}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-6 rounded-xl shadow-md border border-light-green">
            <div className="w-12 h-12 bg-bg-green rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-primary-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-dark-green mb-2">Custom Habits</h3>
            <p className="text-gray-600">Create and track habits that matter to you. Start with a blank slate and build your perfect routine.</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md border border-light-green">
            <div className="w-12 h-12 bg-bg-green rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-primary-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-dark-green mb-2">Visual Progress</h3>
            <p className="text-gray-600">Beautiful charts and progress indicators help you see how far you have come and stay motivated.</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md border border-light-green">
            <div className="w-12 h-12 bg-bg-green rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-primary-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-dark-green mb-2">Weekly & Monthly Views</h3>
            <p className="text-gray-600">Switch between weekly and monthly views to track your habits at different time scales.</p>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center text-gray-500 text-sm">
          <p>Built with Next.js, Supabase, and Tailwind CSS</p>
        </footer>
      </div>
    </div>
  )
}
