import React from "react";

const Contact: React.FC = () => {
  return (
    <div className="min-h-screen bg-defaultBackground">
      <main className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-extrabold mb-8 text-title text-center">
          Contact Us
        </h1>

        <div className="flex flex-col md:flex-row justify-between items-center mb-16">
          <div className="w-full md:w-1/2 mb-8 md:mb-0 md:pr-8">
            <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
            <form className="bg-white p-8 rounded-lg shadow-md">
              <div className="mb-4">
                <label
                  htmlFor="name"
                  className="block text-gray-700 font-bold mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:border-indigo-500"
                  required
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="email"
                  className="block text-gray-700 font-bold mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:border-indigo-500"
                  required
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="subject"
                  className="block text-gray-700 font-bold mb-2"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  className="w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:border-indigo-500"
                  required
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="message"
                  className="block text-gray-700 font-bold mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  className="w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:border-indigo-500"
                  required
                ></textarea>
              </div>
              <div className="text-center">
                <button
                  type="submit"
                  className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>

          <div className="w-full md:w-1/2 md:pl-8">
            <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
            <p className="text-gray-700 mb-4">
              If you have any questions, feel free to reach out to us using the
              contact information below or the form on the left.
            </p>
            <p className="text-gray-700 mb-4">
              <strong>Email:</strong> info@octalelevation.com
            </p>
            <p className="text-gray-700 mb-4">
              <strong>Phone:</strong> +1 (555) 123-4567
            </p>
            <p className="text-gray-700 mb-4">
              <strong>Address:</strong> 1234 Street Name, City, State, Zip Code
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Contact;
