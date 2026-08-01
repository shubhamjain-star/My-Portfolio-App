import { useState } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";

import content from "../data/content";
import InputField from "../components/inputField";
import TextAreaField from "../components/textArea";
import ContactInfoCard from "../components/ContactInfoCard";

import {
  faLocationDot,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";

export default function Contact() {
  const contact = content.contact;

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Loading State
  const [loading, setLoading] = useState(false);

  // Cooldown State
  const [lastSentTime, setLastSentTime] = useState(null);

  // Handle Input Change
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Send Email
  const sendEmail = async () => {
    // Empty field validation
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      toast.error("Please fill all fields.");
      return;
    }

    // Name validation
    if (formData.name.trim().length <= 2) {
      toast.error("Name must contain at least 2 characters.");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    // Message length validation
    if (formData.message.trim().length < 10) {
      toast.error("Message must contain at least 10 characters.");
      return;
    }

    if (formData.message.trim().length > 500) {
      toast.error("Message cannot exceed 500 characters.");
      return;
    }

    // 60-second cooldown
    if (
      lastSentTime &&
      Date.now() - lastSentTime < 60000
    ) {
      const secondsLeft = Math.ceil(
        (60000 - (Date.now() - lastSentTime)) / 1000
      );

      toast.error(
        `Please wait ${secondsLeft} seconds before sending another message.`
      );

      return;
    }

    try {
      setLoading(true);

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      // Start cooldown
      setLastSentTime(Date.now());

      toast.success("Message sent successfully!");

      // Clear form
      setFormData({
        name: "",
        email: "",
        message: "",
      });

    } catch (error) {
      console.error(error);
      toast.error("Failed to send message.");
    } 
    finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-12 py-6 sm:py-10">
      {/* Heading */}
      <div className="flex flex-col items-center justify-center min-h-20 sm:min-h-24 mb-6 sm:mb-8 text-center">
        <div className="flex gap-2 font-bold text-2xl sm:text-3xl lg:text-4xl pt-2 pb-2">
          <h3 className="text-white">{contact.title1}</h3>
          <h3 className="text-cyan-500">{contact.title2}</h3>
        </div>

        <p className="text-white text-sm sm:text-base lg:text-lg">
          {contact.title3}
        </p>
      </div>

      {/* Content Layout */}
      <div className="flex flex-col lg:flex-row items-start justify-center gap-6 sm:gap-8 max-w-7xl mx-auto">

        {/* Left Section (Name & Email Inputs) */}
        <div className="flex flex-col w-full max-w-md mx-auto lg:mx-0 lg:w-1/3 gap-4 sm:gap-5">
          <div className="flex flex-col gap-2">
            <label className="text-white text-base sm:text-lg">
              {contact.name}
            </label>
            <InputField
              name="name"
              placeholder={contact.name}
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-white text-base sm:text-lg">
              {contact.email}
            </label>
            <InputField
              type="email"
              name="email"
              placeholder={contact.email}
              value={formData.email}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Middle Section (Message & Submit Button) */}
        <div className="flex flex-col w-full max-w-md mx-auto lg:mx-0 lg:w-1/3 gap-4 sm:gap-5 lg:mt-9">
          <TextAreaField
            name="message"
            placeholder={contact.message}
            rows={6}
            value={formData.message}
            onChange={handleChange}
          />

          <button
            type="button"
            onClick={sendEmail}
            disabled={loading}
            className="w-full bg-cyan-600 text-white py-3 rounded-lg hover:bg-cyan-800 transition duration-300 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </div>

        {/* Right Section (Contact Info Cards) */}
        <div className="flex flex-col sm:flex-row lg:flex-col w-full max-w-md mx-auto lg:mx-0 lg:w-1/3 gap-6 sm:gap-8 sm:justify-center lg:justify-start lg:mt-9">
          {contact.info.map((item, index) => (
            <ContactInfoCard
              key={index}
              icon={
                item.icon === "location"
                  ? faLocationDot
                  : faEnvelope
              }
              title={item.title}
              value={item.value}
            />
          ))}
        </div>

      </div>
    </div>
  );
}