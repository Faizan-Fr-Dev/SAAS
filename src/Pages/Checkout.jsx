import { useParams } from "react-router-dom";
import { useState } from "react";

export default function CheckoutPage() {
  const { plan } = useParams(); // Get selected plan from URL
  const [formData, setFormData] = useState({ fullName: "", email: "", company: "", cardNumber: "", expiryDate: "", cvc: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const checkouts = JSON.parse(localStorage.getItem("checkouts")) || [];
    checkouts.push({ plan, ...formData });
    localStorage.setItem("checkouts", JSON.stringify(checkouts));
    alert("Payment successful! Details saved.");
  };

  const planDetails = {
    basic: {
      name: "Basic Plan",
      price: "$19/month",
      features: [
        "1 Website",
        "Basic SEO Optimization",
        "Free SSL Certificate",
        "Standard Support",
      ],
    },
    pro: {
      name: "Pro Plan",
      price: "$49/month",
      features: [
        "Up to 5 Websites",
        "Advanced SEO & Speed Optimization",
        "Priority Support",
        "Monthly Reports",
      ],
    },
    enterprise: {
      name: "Enterprise Plan",
      price: "$99/month",
      features: [
        "Unlimited Websites",
        "Custom Integrations",
        "24/7 Premium Support",
        "Dedicated Account Manager",
      ],
    },
  };

  const planInfo = planDetails[plan] || planDetails.basic;

  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-center items-center px-6 py-16">
      <div className="w-full max-w-3xl bg-neutral-900 border border-neutral-700 rounded-3xl shadow-2xl p-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent pointer-events-none" />

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-orange-500">{planInfo.name}</h1>
          <p className="text-gray-400 mt-2">Secure your subscription today</p>
        </div>

        {/* Plan Summary */}
        <div className="bg-neutral-800 rounded-2xl p-6 mb-10 border border-neutral-700">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Subscription Summary</h2>
            <p className="text-2xl font-bold text-orange-400">{planInfo.price}</p>
          </div>
          <ul className="text-gray-300 space-y-2">
            {planInfo.features.map((feature, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="text-orange-400">✔</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* Billing Form */}
        <form className="space-y-5" onSubmit={handleSubmit}>
          <h3 className="text-xl font-semibold text-orange-500">Billing Details</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Full Name"
              required
              className="bg-neutral-800 text-white rounded-lg p-3 w-full focus:ring-2 focus:ring-orange-500 outline-none"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email Address"
              required
              className="bg-neutral-800 text-white rounded-lg p-3 w-full focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>

          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Company (optional)"
            className="bg-neutral-800 text-white rounded-lg p-3 w-full focus:ring-2 focus:ring-orange-500 outline-none"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <input
              type="text"
              name="cardNumber"
              value={formData.cardNumber}
              onChange={handleChange}
              placeholder="Card Number"
              required
              className="bg-neutral-800 text-white rounded-lg p-3 w-full focus:ring-2 focus:ring-orange-500 outline-none"
            />
            <input
              type="text"
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleChange}
              placeholder="Expiry Date (MM/YY)"
              required
              className="bg-neutral-800 text-white rounded-lg p-3 w-full focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>

          <input
            type="text"
            name="cvc"
            value={formData.cvc}
            onChange={handleChange}
            placeholder="CVC"
            required
            className="bg-neutral-800 text-white rounded-lg p-3 w-full focus:ring-2 focus:ring-orange-500 outline-none"
          />

          {/* Checkout Button */}
          <div className="mt-10 text-center">
            <button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-10 rounded-xl transition-all text-lg">
              Proceed to Payment
            </button>
          </div>
        </form>

        <p className="text-center text-gray-500 text-sm mt-4">
          Secured Payment • No hidden charges • Cancel anytime
        </p>
      </div>
    </div>
  );
}
