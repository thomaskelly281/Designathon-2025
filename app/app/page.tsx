export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50 dark:from-gray-900 dark:via-purple-900 dark:to-indigo-900">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-violet-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <main className="relative flex min-h-screen items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-4xl">
          {/* Main content card */}
          <div className="relative backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 rounded-3xl shadow-2xl p-8 sm:p-12 lg:p-16 border border-white/20 dark:border-gray-700/50">
            {/* Decorative gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-100/50 via-violet-100/50 to-indigo-100/50 dark:from-purple-900/20 dark:via-violet-900/20 dark:to-indigo-900/20 rounded-3xl pointer-events-none"></div>
            
            <div className="relative z-10">
              {/* Headline */}
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-8 bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 dark:from-purple-400 dark:via-violet-400 dark:to-indigo-400 bg-clip-text text-transparent leading-tight text-center">
                Welcome to AI Designathon 2025!
              </h1>

              {/* Task description */}
              <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-purple-50 via-violet-50 to-indigo-50 dark:from-purple-900/30 dark:via-violet-900/30 dark:to-indigo-900/30 border border-purple-200/50 dark:border-purple-700/50">
                <p className="text-lg sm:text-xl lg:text-2xl text-gray-700 dark:text-gray-200 leading-relaxed text-center font-medium">
                  Task: Take a marketing concept and build a single page prototype using an AI code-editor of how it can be a fun experience
                </p>
              </div>

            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
