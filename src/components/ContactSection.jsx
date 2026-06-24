import { useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({ fullName: "", email: "", company: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const contacts = JSON.parse(localStorage.getItem("contacts")) || [];
    contacts.push(formData);
    localStorage.setItem("contacts", JSON.stringify(contacts));
    alert("Message sent successfully!");
    setFormData({ fullName: "", email: "", company: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="relative z-10 bg-transparent text-white flex items-center justify-center px-6 py-20"

    >
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Side – Contact Form */}
        <div>
          <h2 className="text-4xl font-bold text-orange-500 mb-4">Contact Us</h2>
          <p className="text-gray-400 mb-8">
            We’d love to hear from you. Fill out the form and we’ll get back to you as soon as possible.
          </p>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-gray-300 mb-2">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="John Doe"
                required
                className="w-full bg-neutral-900 text-white rounded-lg p-3 focus:ring-2 focus:ring-orange-500 outline-none"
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
                required
                className="w-full bg-neutral-900 text-white rounded-lg p-3 focus:ring-2 focus:ring-orange-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">Company</label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Faicom Technologies"
                className="w-full bg-neutral-900 text-white rounded-lg p-3 focus:ring-2 focus:ring-orange-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                placeholder="Enter your message here..."
                required
                className="w-full bg-neutral-900 text-white rounded-lg p-3 focus:ring-2 focus:ring-orange-500 outline-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 transition-colors text-white font-semibold py-3 rounded-lg"
            >
              Submit
            </button>
          </form>
        </div>

        {/* Right Side – Company Info / Users */}
        <div className="flex flex-col justify-center items-center text-center">
          <div className="flex -space-x-3 mb-6">
            {[1, 2, 3, 4, 5].map((id) => (
              <img
                key={id}
                src={`https://randomuser.me/api/portraits/${id % 2 ? 'men' : 'women'}/${id}.jpg`}
                alt="user"
                className="w-12 h-12 rounded-full border-2 border-orange-500"
              />
            ))}
          </div>

          <h3 className="text-2xl font-semibold mb-4">
            Faicom is trusted by businesses worldwide
          </h3>
          <p className="text-gray-400 max-w-md">
            Empowering companies with innovative, high-performance web solutions built with precision and creativity.
          </p>
        </div>
      </div>
    </section>
  );
}
