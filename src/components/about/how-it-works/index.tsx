"use client";

import { ArrowRight, Upload, Users, Download } from "lucide-react";

export function HowItWorksSection() {
  const steps = [
    {
      icon: Upload,
      title: "Share Your Notes",
      description:
        "Upload your class notes, assignments, and study materials securely to your personal library.",
      color: "slate",
    },
    {
      icon: Users,
      title: "Connect & Discover",
      description:
        "Find study groups, connect with classmates, and discover high-quality notes from your courses.",
      color: "white",
    },
    {
      icon: Download,
      title: "Learn & Succeed",
      description:
        "Access shared resources, collaborate on projects, and achieve better academic outcomes together.",
      color: "blue",
    },
  ];

  return (
    <section className="py-20 px-4 dark:bg-neutral-950 transition-colors">
      <div className="container max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white">
            How It Works
          </h2>
          <p className="text-lg text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto">
            Getting started with Notes Mania is simple. Follow these three steps
            to join thousands of students already learning together.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 relative">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === steps.length - 1;

            // Colors
            const bgColor =
              step.color === "slate"
                ? "bg-white/20 dark:bg-white/10"
                : step.color === "white"
                ? "bg-white/20 dark:bg-white/10"
                : "bg-blue-400/20 dark:bg-blue-500/20";

            const iconColor =
              step.color === "blue"
                ? "text-blue-500 dark:text-blue-400"
                : "text-neutral-900 dark:text-white";

            const stepTagBg =
              step.color === "blue"
                ? "bg-blue-400/20 dark:bg-blue-500/20"
                : "bg-white/10 dark:bg-white/10";

            const stepTagText =
              step.color === "blue"
                ? "text-blue-500 dark:text-blue-400"
                : "text-neutral-900 dark:text-white";

            return (
              <div key={index} className="relative">
                {/* Connector Arrow (desktop only) */}
                {!isLast && (
                  <div className="hidden md:block absolute top-20 -right-4 z-10">
                    <ArrowRight className="w-8 h-8 text-white/20 dark:text-white/10" />
                  </div>
                )}

                {/* Step Card */}
                <div className="bg-white/90 dark:bg-neutral-800/30 backdrop-blur-xl border border-white/10 dark:border-neutral-700 rounded-2xl p-8 space-y-6 h-full shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
                  <div className="space-y-4">
                    {/* Icon */}
                    <div className={`w-16 h-16 rounded-xl flex items-center justify-center ${bgColor} ${iconColor}`}>
                      <Icon className="w-8 h-8" />
                    </div>

                    {/* Step Title */}
                    <div className="space-y-2">
                      <span className={`text-sm font-semibold px-3 py-1 rounded-full ${stepTagBg} ${stepTagText}`}>
                        Step {index + 1}
                      </span>
                      <h3 className="text-xl font-semibold text-neutral-900 dark:text-white">{step.title}</h3>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
