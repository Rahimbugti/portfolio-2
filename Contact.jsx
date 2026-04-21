import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";


export default function Contact() {
  const form = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("Sending...");

    emailjs
      .sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        form.current,
        "YOUR_PUBLIC_KEY"
      )
      .then(
        (result) => {
          console.log(result.text);
          setStatus("Message sent successfully ✅");
          form.current.reset();
        },
        (error) => {
          console.log(error.text);
          setStatus("Failed to send message ❌");
        }
      );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-6">
      <form
        ref={form}
        onSubmit={sendEmail}
        className="w-full max-w-md bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/10"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Contact Me</h2>

        <input
          type="text"
          name="user_name"
          placeholder="Your Name"
          className="w-full p-3 mb-3 rounded bg-black/40 border border-gray-600 outline-none"
          required
        />

        <input
          type="email"
          name="user_email"
          placeholder="Your Email"
          className="w-full p-3 mb-3 rounded bg-black/40 border border-gray-600 outline-none"
          required
        />

        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          className="w-full p-3 mb-3 rounded bg-black/40 border border-gray-600 outline-none"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 transition p-3 rounded font-semibold"
        >
          Send Message
        </button>

        {status && <p className="mt-3 text-center text-sm">{status}</p>}
      </form>
    </div>
  );
}