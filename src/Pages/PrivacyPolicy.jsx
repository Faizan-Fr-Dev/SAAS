import React from "react";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-black text-gray-200 px-6 py-20 flex justify-center">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-4">
            Privacy <span className="text-orange-500">Policy</span>
          </h1>
          <p className="text-gray-400">
            Last updated: October 2025 • Your privacy matters to us.
          </p>
        </div>

        {/* Section 1 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-orange-400 mb-3">
            1. Introduction
          </h2>
          <p className="text-gray-300 leading-relaxed">
            At <span className="font-semibold text-white">FaiDev.io</span>, we respect your privacy and are committed to
            protecting your personal information. This policy explains how we
            collect, use, and safeguard your data when you visit our website or
            use our services.
          </p>
        </section>

        {/* Section 2 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-orange-400 mb-3">
            2. Information We Collect
          </h2>
          <ul className="list-disc pl-6 text-gray-300 space-y-2">
            <li>Personal details (like name, email, contact information)</li>
            <li>Usage data such as IP address, browser type, and visit duration</li>
            <li>Cookies to enhance your experience on our site</li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-orange-400 mb-3">
            3. How We Use Your Information
          </h2>
          <p className="text-gray-300 leading-relaxed">
            We use your data to improve our services, personalize your
            experience, communicate updates, and maintain website security. We
            never sell your data to third parties.
          </p>
        </section>

        {/* Section 4 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-orange-400 mb-3">
            4. Data Security
          </h2>
          <p className="text-gray-300 leading-relaxed">
            We implement strong security measures to protect your information
            against unauthorized access or disclosure. However, please remember
            that no method of online transmission is 100% secure.
          </p>
        </section>

        {/* Section 5 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-orange-400 mb-3">
            5. Your Rights
          </h2>
          <p className="text-gray-300 leading-relaxed">
            You can request to access, correct, or delete your personal
            information at any time. Contact us at{" "}
            <span className="text-orange-400">support@faidev.io</span> for any
            privacy-related inquiries.
          </p>
        </section>

        {/* Section 6 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-orange-400 mb-3">
            6. Updates to This Policy
          </h2>
          <p className="text-gray-300 leading-relaxed">
            We may update this Privacy Policy from time to time. Any changes
            will be posted on this page with an updated “Last Updated” date.
          </p>
        </section>

        {/* Footer Note */}
        <div className="mt-16 text-center text-gray-500 border-t border-neutral-700 pt-6">
          <p>© 2025 FaiDev.io — All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
