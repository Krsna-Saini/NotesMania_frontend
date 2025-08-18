"use client";

import { Star } from "lucide-react";
import { motion } from "framer-motion"; // ✅ correct, named import
import CountUp from "react-countup";

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Emily Zhang",
      role: "Pre-Med Student, UCLA",
      content:
        "Notes Mania saved my organic chemistry grade! Finding detailed notes from students who already aced the class was a game-changer.",
      rating: 5,
      course: "Organic Chemistry",
    },
    {
      name: "David Thompson",
      role: "Engineering Student, MIT",
      content:
        "The collaborative features are incredible. Our study group uses it to share problem sets and compare solutions. It's like having a study buddy 24/7.",
      rating: 5,
      course: "Calculus III",
    },
    {
      name: "Maya Patel",
      role: "Business Major, NYU",
      content:
        "I was struggling with economics until I found comprehensive notes on Notes Mania. The quality and organization made complex concepts finally click.",
      rating: 5,
      course: "Microeconomics",
    },
    {
      name: "James Wilson",
      role: "Psychology Student, Berkeley",
      content:
        "As someone who learns better from peer explanations, Notes Mania is perfect. Real students explaining concepts in ways that actually make sense.",
      rating: 5,
      course: "Research Methods",
    },
  ];

  return (
    <section className="py-20 px-4 dark:bg-neutral-950 transition-colors">
      <div className="container max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white">
            Student Success Stories
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-300 max-w-2xl mx-auto">
            Hear from students who&apos;ve transformed their academic journey
            with Notes Mania. Real stories from real students achieving real
            results.
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="bg-white dark:bg-neutral-800 shadow-md rounded-xl p-8 space-y-6 hover:shadow-lg transition"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="flex items-center gap-1 text-yellow-500">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <blockquote className="text-neutral-800 dark:text-neutral-200 leading-relaxed">
                &quot;{testimonial.content}&quot;
              </blockquote>
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-neutral-900 dark:text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    {testimonial.role}
                  </p>
                </div>
                <span className="bg-neutral-100 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-200 text-xs font-medium px-3 py-1 rounded-full">
                  {testimonial.course}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 text-center">
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              whileInView={{ scale: [0.9, 1] }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-3xl font-bold text-neutral-900 dark:text-white">
                <CountUp end={50000} suffix="+" duration={3} />
              </p>
              <p className="text-neutral-600 dark:text-neutral-400">Active Students</p>
            </motion.div>

            <motion.div
              whileInView={{ scale: [0.9, 1] }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <p className="text-3xl font-bold text-neutral-900 dark:text-white">
                <CountUp end={1000000} suffix="+" duration={3} />
              </p>
              <p className="text-neutral-600 dark:text-neutral-400">Notes Shared</p>
            </motion.div>

            <motion.div
              whileInView={{ scale: [0.9, 1] }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <p className="text-3xl font-bold text-neutral-900 dark:text-white">
                <CountUp end={500} suffix="+" duration={3} />
              </p>
              <p className="text-neutral-600 dark:text-neutral-400">Universities</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
