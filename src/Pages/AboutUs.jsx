"use client";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white dark:from-neutral-900 dark:to-black flex flex-col items-center justify-center px-6 py-20 text-center">
      
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-6xl font-bold text-neutral-800 dark:text-white mb-6"
      >
        About <span className="text-orange-500">Us</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="max-w-2xl text-neutral-600 dark:text-neutral-400 text-lg leading-relaxed mb-12"
      >
        We’re a team of passionate developers, designers, and creators who love
        turning ideas into beautiful, functional web experiences. Our mission is
        to craft digital products that not only look great but also perform flawlessly.
      </motion.p>

      {/* Cards Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl"
      >
        {[
          {
            title: "Our Mission",
            desc: "To empower brands and businesses through stunning, performance-driven websites.",
            icon: "🚀",
          },
          {
            title: "Our Vision",
            desc: "To be recognized globally as a leading force in innovative web design and development.",
            icon: "🌍",
          },
          {
            title: "Our Values",
            desc: "Creativity, transparency, and a relentless focus on user experience drive everything we do.",
            icon: "💡",
          },
        ].map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -5, scale: 1.03 }}
            className="p-8 rounded-2xl bg-white/70 dark:bg-neutral-800/70 shadow-lg backdrop-blur-md border border-neutral-200 dark:border-neutral-700 transition"
          >
            <div className="text-4xl mb-4">{item.icon}</div>
            <h3 className="text-xl font-semibold text-neutral-800 dark:text-white mb-2">
              {item.title}
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400">{item.desc}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="mt-16"
      >
        <a
          href="/book-call"
          className="px-8 py-4 bg-orange-500 text-white font-semibold rounded-xl shadow-lg hover:-translate-y-1 hover:shadow-2xl transition"
        >
          Contact Us
        </a>
      </motion.div>
    </div>
  );
}
