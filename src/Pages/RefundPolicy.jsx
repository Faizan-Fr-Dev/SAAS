import React from "react";

export default function RefundPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white py-20 px-6">
      <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-xl shadow-2xl rounded-3xl p-10 border border-white/10">
        <h1 className="text-4xl font-extrabold mb-4 text-center text-orange-500">
          Refund Policy
        </h1>
        <p className="text-gray-300 mb-10 text-center">
          Last updated: October 2025
        </p>

        <section className="space-y-10 text-gray-200 leading-relaxed">
          <div>
            <h2 className="text-2xl font-semibold mb-3 text-orange-400">
              1. Overview
            </h2>
            <p>
              At <strong>FaiDev.IO</strong>, we strive to deliver high-quality digital
              services and products. If you are not entirely satisfied with your
              purchase, our refund policy ensures transparency and fairness.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-3 text-orange-400">
              2. Eligibility for Refunds
            </h2>
            <p>
              Refunds are available only under specific conditions:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Request must be made within <strong>7 days</strong> of purchase.</li>
              <li>
                The product or service must not have been fully delivered or used.
              </li>
              <li>
                Refunds are not applicable to <strong>customized development</strong> or
                <strong> one-time setup services</strong>.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-3 text-orange-400">
              3. Non-Refundable Items
            </h2>
            <p>
              The following items or services are non-refundable:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Domain and hosting fees</li>
              <li>Third-party integrations or licenses</li>
              <li>Completed design or development work</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-3 text-orange-400">
              4. How to Request a Refund
            </h2>
            <p>
              To initiate a refund request, please contact our support team at{" "}
              <a
                href="mailto:support@faidev.io"
                className="text-orange-400 underline hover:text-orange-300 transition"
              >
                support@faidev.io
              </a>{" "}
              with your order ID and a brief explanation of the issue. Our team
              will review and respond within 2–3 business days.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-3 text-orange-400">
              5. Late or Missing Refunds
            </h2>
            <p>
              If you haven’t received a refund yet, please check your bank or
              payment provider. It may take some time before your refund is officially posted.
              If you still haven’t received it after 7 business days, contact us again at{" "}
              <a
                href="mailto:support@faidev.io"
                className="text-orange-400 underline hover:text-orange-300 transition"
              >
                support@faidev.io
              </a>.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-3 text-orange-400">
              6. Policy Updates
            </h2>
            <p>
              We may update this Refund Policy from time to time. Updates will be
              reflected on this page with a new “Last Updated” date.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
