import { useState } from "react";

export default function BookCall() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    preferredTime: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const calls = JSON.parse(localStorage.getItem("bookCalls")) || [];
    calls.push(formData);
    localStorage.setItem("bookCalls", JSON.stringify(calls));
    // Redirect to Zoom link or confirmation
    window.open("https://zoom.us/j/1234567890?pwd=abcdef", "_blank");
  };

  return (
    <section className="min-h-screen bg-black text-white flex items-center justify-center px-6 py-20 border-t border-orange-500">
      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left - Form */}
        <div>
          <h2 className="text-4xl font-bold text-orange-500 mb-4">Schedule a Call</h2>
          <p className="text-gray-400 mb-8">
            Let’s schedule a quick call to discuss your project or ideas.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-300 mb-2">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full bg-neutral-900 text-white rounded-lg p-3 focus:ring-2 focus:ring-orange-500 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="hello@example.com"
                className="w-full bg-neutral-900 text-white rounded-lg p-3 focus:ring-2 focus:ring-orange-500 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">Preferred Time</label>
              <input
                type="datetime-local"
                name="preferredTime"
                value={formData.preferredTime}
                onChange={handleChange}
                className="w-full bg-neutral-900 text-white rounded-lg p-3 focus:ring-2 focus:ring-orange-500 outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 transition-colors text-white font-semibold py-3 rounded-lg"
            >
              Schedule Now
            </button>
          </form>
        </div>

        {/* Right - Illustration or Text */}
        <div className="flex flex-col justify-center items-center text-center">
          <h3 className="text-2xl font-semibold mb-4">Your time is valuable</h3>
          <p className="text-gray-400 max-w-md">
            We’ll make sure your consultation is productive and focused on your project needs.
          </p>
        </div>
      </div>
    </section>
  );
}
