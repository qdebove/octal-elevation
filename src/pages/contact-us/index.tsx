import React, { useState } from "react";

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const validateForm = () => {
    let valid = true;
    let errors = {
      name: "",
      email: "",
      subject: "",
      message: "",
    };

    if (!formData.name) {
      valid = false;
      errors.name = "Name is required.";
    }

    if (!formData.email) {
      valid = false;
      errors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      valid = false;
      errors.email = "Email address is invalid.";
    }

    if (!formData.subject) {
      valid = false;
      errors.subject = "Subject is required.";
    }

    if (!formData.message) {
      valid = false;
      errors.message = "Message is required.";
    }

    setErrors(errors);
    return valid;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validateForm()) {
      // Perform form submission logic here
      console.log("Form submitted", formData);
      setSuccessMessage(
        "Thank you for your message. We will get back to you shortly."
      );
      // Reset form
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
      setErrors({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    }
  };

  return (
    <div className="min-h-screen bg-defaultBackground">
      <main className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-8 text-title text-center">
          Contact Us
        </h1>
        <div className="flex flex-col justify-between items-center mb-16">
          <div className="w-full md:w-1/2 md:mb-0 md:pr-8">
            <h2 className="text-2xl font-bold mb-4 text-subTitle">
              Any Questions? Feel free to ask!
            </h2>
            <form
              className="bg-white p-8 rounded-lg shadow-md"
              onSubmit={handleSubmit}
            >
              <div className="mb-4">
                <label
                  htmlFor="name"
                  className="block text-text font-bold mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:border-default"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                {errors.name && (
                  <p className="text-error text-xs mt-1">{errors.name}</p>
                )}
              </div>
              <div className="mb-4">
                <label
                  htmlFor="email"
                  className="block text-text font-bold mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:border-default"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                {errors.email && (
                  <p className="text-error text-xs mt-1">{errors.email}</p>
                )}
              </div>
              <div className="mb-4">
                <label
                  htmlFor="subject"
                  className="block text-text font-bold mb-2"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  className="w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:border-default"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
                {errors.subject && (
                  <p className="text-error text-xs mt-1">{errors.subject}</p>
                )}
              </div>
              <div className="mb-4">
                <label
                  htmlFor="message"
                  className="block text-text font-bold mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  className="w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:border-default"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
                {errors.message && (
                  <p className="text-error text-xs mt-1">{errors.message}</p>
                )}
              </div>
              <div className="text-center">
                <button
                  type="submit"
                  className="bg-button text-white px-4 py-2 rounded hover:bg-buttonHover"
                >
                  Send Message
                </button>
              </div>
              {successMessage && (
                <p className="text-success text-xs mt-4">{successMessage}</p>
              )}
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Contact;

export async function getStaticProps(context: { locale: string }) {
  return {
    props: {
      messages: (await import(`../../../messages/${context.locale}.json`))
        .default,
    },
  };
}
