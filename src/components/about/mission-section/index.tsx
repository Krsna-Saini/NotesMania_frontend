"use client";

export function MissionSection() {
  return (
    <section className="py-20 px-4 dark:bg-neutral-950 transition-colors">
      <div className="container max-w-4xl mx-auto text-center">
        <div className="space-y-12">
          {/* Heading */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white">
              Why We Exist
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-white/20 to-blue-400/40 mx-auto rounded-full" />
          </div>

          {/* Mission Card */}
          <div className="bg-white/90 dark:bg-neutral-800/30 backdrop-blur-xl border border-white/10 dark:border-neutral-700 rounded-2xl p-8 md:p-12 space-y-8 shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
            <p className="text-lg md:text-xl text-neutral-700 dark:text-neutral-300 leading-relaxed">
              We believe that knowledge shared is knowledge multiplied. Every semester, millions of students 
              struggle alone with complex concepts that their peers have already mastered. Notes Mania exists 
              to break down these barriers and create a world where academic success is collaborative, 
              accessible, and achievable for everyone.
            </p>

            {/* Core Values */}
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              {/* Collaboration */}
              <div className="text-center space-y-3">
                <div className="w-12 h-12 bg-white/20 dark:bg-white/10 rounded-xl flex items-center justify-center mx-auto">
                  <div className="w-6 h-6 bg-white dark:bg-neutral-200 rounded-full" />
                </div>
                <h3 className="font-semibold text-neutral-900 dark:text-white">Collaboration</h3>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">Learning together, achieving more</p>
              </div>

              {/* Trust */}
              <div className="text-center space-y-3">
                <div className="w-12 h-12 bg-white/20 dark:bg-white/10 rounded-xl flex items-center justify-center mx-auto">
                  <div className="w-6 h-6 bg-neutral-200 dark:bg-white rounded-full" />
                </div>
                <h3 className="font-semibold text-neutral-900 dark:text-white">Trust</h3>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">Safe, verified, and reliable</p>
              </div>

              {/* Growth */}
              <div className="text-center space-y-3">
                <div className="w-12 h-12 bg-blue-400/20 dark:bg-blue-500/20 rounded-xl flex items-center justify-center mx-auto">
                  <div className="w-6 h-6 bg-blue-400 dark:bg-blue-400 rounded-full" />
                </div>
                <h3 className="font-semibold text-neutral-900 dark:text-white">Growth</h3>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">Empowering academic excellence</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
