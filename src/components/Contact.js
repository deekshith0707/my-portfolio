import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="p-10 flex justify-center">
      <div className="glossy-card max-w-3xl p-6 text-center">
        <h2 className="text-3xl font-bold mb-4 text-blue-400">Contact Me</h2>
        <p className="text-gray-200 mb-4">
          Feel free to reach out via email or connect with me on LinkedIn/GitHub.
        </p>
        <a href="mailto:your.email@example.com" className="glossy-btn mt-2 inline-block">
          your.email@example.com
        </a>
      </div>
    </section>
  );
};

export default Contact;
