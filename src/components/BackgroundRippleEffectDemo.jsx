"use client";
import React from "react";
import { BackgroundRippleEffect } from "../components/background-ripple-effect";
import { useNavigate } from "react-router-dom"; // ✅ Added for navigation

export function BackgroundRippleEffectDemo() {
  const navigate = useNavigate(); // ✅ Initialize navigation

  // ✅ Scroll to Contact section
  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col items-start justify-start overflow-hidden">
      <BackgroundRippleEffect />
      <div className="mt-60 w-full">
        <h2 className="relative z-10 mx-auto max-w-4xl text-center text-2xl font-bold text-neutral-700 md:text-4xl lg:text-7xl dark:text-neutral-100">
          Launch Your Digital Presence in Style
        </h2>
        <p className="relative z-10 mx-auto mt-4 max-w-xl text-center text-neutral-800 dark:text-neutral-500">
          Fast. Fluid. Future-ready websites built with precision.
        </p>
        <div className="relative z-10 mx-auto mt-8 flex items-center justify-center gap-4">
          {/* ✅ Scrolls to Contact section */}
          <button
            onClick={scrollToContact}
            className="rounded-lg bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            Get Started
          </button>

          {/* ✅ Navigates to About Us page */}
          <button
            onClick={() => navigate("/about")}
            className="rounded-lg border border-orange-500 bg-transparent px-6 py-3 text-sm font-semibold text-neutral-700 transition hover:-translate-y-0.5 hover:border-neutral-400 dark:border-neutral-700 dark:text-neutral-300 dark:hover:border-neutral-600"
          >
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
}
