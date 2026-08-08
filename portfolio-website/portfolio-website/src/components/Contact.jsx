import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { profile } from "../data/portfolioData";

function validateContactForm(data) {
  const errors = {};
  if (!data.name.trim()) errors.name = "Name is required";
  if (!data.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^\S+@\S+\.\S+$/.test(data.email)) {
    errors.email = "Enter a valid email address";
  }
  if (!data.message.trim()) errors.message = "Message cannot be empty";
  return errors;
}

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateContactForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    // No backend in this phase - form data is validated and "submitted" locally.
    // To make this send real emails, connect a service like Formspree or EmailJS.
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  }

  return (
    <section id="contact" className="max-w-5xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-bold text-brand-dark mb-10 text-center">Get In Touch</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Contact info */}
        <div className="space-y-4">
          <p className="text-gray-600 mb-6">
            Have a project in mind or just want to connect? Feel free to reach out.
          </p>
          <div className="flex items-center gap-3 text-gray-700">
            <Mail size={18} className="text-brand-blue" /> {profile.email}
          </div>
          <div className="flex items-center gap-3 text-gray-700">
            <Phone size={18} className="text-brand-blue" /> {profile.phone}
          </div>
          <div className="flex items-center gap-3 text-gray-700">
            <MapPin size={18} className="text-brand-blue" /> {profile.location}
          </div>
          <div className="flex gap-4 pt-4">
            <a href={profile.social.github} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-brand-blue">
              <FaGithub size={22} />
            </a>
            <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-brand-blue">
              <FaLinkedin size={22} />
            </a>
            <a href={profile.social.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-brand-blue">
              <FaInstagram size={22} />
            </a>
          </div>
        </div>

        {/* Contact form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {submitted && (
            <div className="bg-green-50 text-green-700 text-sm px-4 py-3 rounded-lg">
              Thanks for reaching out! Your message has been noted.
            </div>
          )}

          <div>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-blue ${
                errors.name ? "border-red-400" : "border-gray-200"
              }`}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          <div>
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-blue ${
                errors.email ? "border-red-400" : "border-gray-200"
              }`}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          <input
            type="text"
            name="subject"
            placeholder="Subject (optional)"
            value={formData.subject}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-blue"
          />

          <div>
            <textarea
              name="message"
              placeholder="Your Message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              className={`w-full border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-blue ${
                errors.message ? "border-red-400" : "border-gray-200"
              }`}
            />
            {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
          </div>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 w-full bg-brand-blue text-white py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            <Send size={18} /> Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
