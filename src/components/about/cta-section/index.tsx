"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";

export function CTASection() {
  const benefits = [
    "Free to join and start sharing",
    "Access to thousands of verified notes",
    "Connect with students in your courses",
    "Secure and private platform",
  ];

  return (
    <section className="py-20 px-4  dark:bg-neutral-950 transition-colors">
      <div className="container max-w-4xl mx-auto">
        <div className="bg-white/90 dark:bg-neutral-800/30 backdrop-blur-xl rounded-2xl p-8 md:p-16 text-center space-y-10 border border-white/10 dark:border-neutral-700 shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
          
          {/* Heading */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white">
              Ready to Study Smarter?
            </h2>
            <p className="text-lg text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto">
              Join thousands of students who are already collaborating, sharing knowledge, 
              and achieving better grades together. Your academic success story starts here.
            </p>
          </div>

          {/* Benefits List */}
          <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto text-left">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-6 h-6 bg-white/20 dark:bg-white/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-neutral-900 dark:text-white" />
                </div>
                <span className="text-neutral-900 dark:text-white">{benefit}</span>
              </div>
            ))}
          </div>

          {/* Call to Action Buttons */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-black dark:bg-white/90 dark:text-black hover:bg-neutral-200 dark:hover:bg-white/70 px-8 py-6 text-lg font-medium rounded-xl shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5 transition-all duration-300 group"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border border-black/50 dark:border-neutral-600 hover:border-white/40 dark:hover:border-neutral-400 text-black dark:text-white hover:bg-white/10 dark:hover:bg-white/20 px-8 py-6 text-lg font-medium rounded-xl transition-all duration-300"
              >
                Watch Demo
              </Button>
            </div>

            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              No credit card required • Join in under 2 minutes
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
