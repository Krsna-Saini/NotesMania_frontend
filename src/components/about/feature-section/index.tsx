"use client";

import { Shield, Users, Search, Clock, BookOpen, Star } from "lucide-react";

export function FeaturesSection() {
  const features = [
    {
      icon: Shield,
      title: "Secure & Private",
      description: "End-to-end encryption ensures your notes and personal information stay protected.",
    },
    {
      icon: Users,
      title: "Collaborative Learning",
      description: "Join study groups, share insights, and learn from your peers in real-time.",
    },
    {
      icon: Search,
      title: "Smart Discovery",
      description: "Find exactly what you need with AI-powered search across all subjects and courses.",
    },
    {
      icon: Clock,
      title: "Save Time",
      description: "Stop recreating what already exists. Access quality notes and focus on understanding.",
    },
    {
      icon: BookOpen,
      title: "Organized Library",
      description: "Keep all your study materials organized by course, subject, and topic automatically.",
    },
    {
      icon: Star,
      title: "Quality Content",
      description: "Community-rated notes ensure you're always accessing the best study materials.",
    },
  ];

  return (
    <section className="py-20 px-4 dark:bg-neutral-950 transition-colors">
      <div className="container max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white">
            Everything You Need to Succeed
          </h2>
          <p className="text-lg text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto">
            Notes Mania combines powerful features with an intuitive design to create 
            the ultimate studying and collaboration experience.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white/90 dark:bg-neutral-800/30 backdrop-blur-xl border border-white/10 dark:border-neutral-700 rounded-2xl p-8 space-y-6 shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl flex items-center justify-center bg-white/20 dark:bg-white/10">
                  <Icon className="w-7 h-7 text-neutral-900 dark:text-white" />
                </div>

                {/* Title & Description */}
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-neutral-900 dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {feature.description}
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
