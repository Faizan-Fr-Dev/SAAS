import React from "react";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white py-20 px-6">
      <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-xl shadow-2xl rounded-3xl p-10 border border-white/10">
        <h1 className="text-4xl font-extrabold mb-4 text-center text-orange-500">
          Terms of Service
        </h1>
        <p className="text-gray-300 mb-10 text-center">
          Last updated: October 2025
        </p>

        <section className="space-y-10 text-gray-200 leading-relaxed">
          <div>
            <h2 className="text-2xl font-semibold mb-3 text-orange-400">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using <strong>FaiDev.IO</strong>, you agree to comply with these Terms of Service 
              and all applicable laws. If you do not agree, please discontinue using our services immediately.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-3 text-orange-400">
              2. Use of Our Services
            </h2>
            <p>
              You agree to use our website only for lawful purposes. Any misuse, fraudulent activity, or 
              unauthorized access may lead to account suspension or termination.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-3 text-orange-400">
              3. Account Responsibility
            </h2>
            <p>
              You are responsible for maintaining the confidentiality of your account credentials. 
              <strong> FaiDev.IO</strong> is not liable for any loss or damage caused by unauthorized access to your account.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-3 text-orange-400">
              4. Intellectual Property
            </h2>
            <p>
              All materials, designs, and content on <strong>FaiDev.IO</strong> are protected by copyright 
              and intellectual property laws. Copying or redistributing content without written permission 
              is strictly prohibited.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-3 text-orange-400">
              5. Limitation of Liability
            </h2>
            <p>
              <strong>FaiDev.IO</strong> shall not be held responsible for any indirect, incidental, or 
              consequential damages resulting from the use of our services.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-3 text-orange-400">
              6. Changes to Terms
            </h2>
            <p>
              We may update these Terms from time to time. Changes will be posted on this page along 
              with the updated date. Continued use of the platform means you accept the revised terms.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-3 text-orange-400">
              7. Contact Us
            </h2>
            <p>
              For any questions about these Terms, please reach out to us at{" "}
              <a
                href="mailto:support@faidev.io"
                className="text-orange-400 underline hover:text-orange-300 transition"
              >
                support@faidev.io
              </a>.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
