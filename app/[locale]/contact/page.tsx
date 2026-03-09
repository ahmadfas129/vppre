"use client";

import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert("Thank you for your message. We will get back to you soon!");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-textPrimary mb-6">
            Contact Us
          </h1>
          <p className="text-xl md:text-2xl text-textSecondary">
            Get in touch with our team for any questions or support
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Form */}
          <div className="bg-white p-8 lg:p-10 rounded-2xl shadow-xl hover:shadow-2xl transition-all">
            <h2 className="text-3xl font-bold text-textPrimary mb-8">
              Send us a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-textPrimary mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-primary transition-colors"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-textPrimary mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-primary transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-textPrimary mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-primary transition-colors"
                  placeholder="How can we help?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-textPrimary mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-primary transition-colors"
                  placeholder="Your message..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-primary to-secondary text-white py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
              >
                Send Message →
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div>
            <div className="bg-gradient-to-br from-primary/10 to-highlight/10 p-8 lg:p-10 rounded-2xl mb-8 shadow-lg hover:shadow-xl transition-all">
              <h2 className="text-3xl font-bold text-textPrimary mb-8">
                Get in Touch
              </h2>
              <div className="space-y-6">
                <div className="flex items-start p-4 bg-white/50 rounded-xl hover:bg-white transition-all">
                  <div className="text-3xl mr-4">📧</div>
                  <div>
                    <h3 className="font-bold text-textPrimary text-lg">Email</h3>
                    <p className="text-textSecondary">contact@vppre.com</p>
                  </div>
                </div>
                <div className="flex items-start p-4 bg-white/50 rounded-xl hover:bg-white transition-all">
                  <div className="text-3xl mr-4">📞</div>
                  <div>
                    <h3 className="font-bold text-textPrimary text-lg">Phone</h3>
                    <p className="text-textSecondary">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start p-4 bg-white/50 rounded-xl hover:bg-white transition-all">
                  <div className="text-3xl mr-4">📍</div>
                  <div>
                    <h3 className="font-bold text-textPrimary text-lg">Address</h3>
                    <p className="text-textSecondary">
                      123 Energy Boulevard<br />
                      Green City, GC 12345
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 lg:p-10 rounded-2xl shadow-lg hover:shadow-xl transition-all">
              <h3 className="text-2xl font-bold text-textPrimary mb-6">
                Office Hours
              </h3>
              <div className="space-y-2 text-textSecondary">
                <p><span className="font-semibold">Monday - Friday:</span> 9:00 AM - 6:00 PM</p>
                <p><span className="font-semibold">Saturday:</span> 10:00 AM - 4:00 PM</p>
                <p><span className="font-semibold">Sunday:</span> Closed</p>
              </div>
            </div>

            <div className="mt-6 bg-secondary text-white p-8 rounded-lg">
              <h3 className="text-xl font-bold mb-4">
                24/7 Support
              </h3>
              <p className="mb-4">
                Enterprise customers have access to 24/7 priority support
              </p>
              <a
                href="/pricing"
                className="inline-block bg-white text-secondary font-semibold px-6 py-2 rounded-lg hover:bg-light transition-colors duration-200"
              >
                Upgrade to Enterprise
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
