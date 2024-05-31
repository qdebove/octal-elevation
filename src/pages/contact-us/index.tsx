import { useTranslations } from "next-intl";
import React, { useEffect, useState } from "react";

const Contact: React.FC = () => {
  const t = useTranslations("CONTACT_US");

  const [isLoading, setIsLoading] = useState(true);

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
  const [serverErrorMessage, setServerErrorMessage] = useState("");

  useEffect(() => {
    fetch("/api/csrfToken")
      .then((res) => {
        if (!res.ok) {
          setServerErrorMessage("ERRORS.SERVER_ERROR");
        }
      })
      .catch((error) => {
        console.error("CSRF token fetch error", error);
        setServerErrorMessage("ERRORS.SERVER_ERROR");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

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
      errors.name = "ERRORS.NAME_REQUIRED";
    }

    if (!formData.email) {
      valid = false;
      errors.email = "ERRORS.EMAIL_REQUIRED";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      valid = false;
      errors.email = "ERRORS.EMAIL_INVALID";
    }

    if (!formData.subject) {
      valid = false;
      errors.subject = "ERRORS.SUBJECT_REQUIRED";
    }

    if (!formData.message) {
      valid = false;
      errors.message = "ERRORS.MESSAGE_REQUIRED";
    }

    setErrors(errors);
    return valid;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validateForm()) {
      setIsLoading(true);
      try {
        const result = await fetch("/api/contact", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });

        if (result.ok) {
          setSuccessMessage("SUCCESS_MESSAGE");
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
        } else {
          setSuccessMessage("");
          setServerErrorMessage("ERRORS.SERVER_ERROR");
        }
      } catch (error) {
        // Handle error
        console.error("Form submission error", error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-defaultBackground">
      <main className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-8 text-title text-center">
          {t("TITLE")}
        </h1>
        <div className="flex flex-col justify-between items-center mb-16">
          <div className="w-full md:w-1/2 md:mb-0 md:pr-8">
            <h2 className="text-2xl font-bold mb-4 text-subTitle text-justify">
              {t("SUBTITLE")}*
            </h2>
            <form
              className="bg-white p-8 rounded-lg shadow-md relative"
              onSubmit={handleSubmit}
            >
              {isLoading && (
                <div className="absolute inset-0 bg-selected bg-opacity-50 flex items-center justify-center z-10">
                  <div className="loader ease-linear rounded-full border-8 border-t-8 border-selected h-16 w-16"></div>
                </div>
              )}
              <div className="mb-4">
                <label
                  htmlFor="name"
                  className="block text-text font-bold mb-2"
                >
                  {t("NAME")}*
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:border-default"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                />
                {errors.name && (
                  <p className="text-error text-xs mt-1">{t(errors.name)}</p>
                )}
              </div>
              <div className="mb-4">
                <label
                  htmlFor="email"
                  className="block text-text font-bold mb-2"
                >
                  {t("EMAIL")}*
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:border-default"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                />
                {errors.email && (
                  <p className="text-error text-xs mt-1">{t(errors.email)}</p>
                )}
              </div>
              <div className="mb-4">
                <label
                  htmlFor="subject"
                  className="block text-text font-bold mb-2"
                >
                  {t("SUBJECT")}*
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  className="w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:border-default"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                />
                {errors.subject && (
                  <p className="text-error text-xs mt-1">{t(errors.subject)}</p>
                )}
              </div>
              <div className="mb-4">
                <label
                  htmlFor="message"
                  className="block text-text font-bold mb-2"
                >
                  {t("MESSAGE")}*
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  className="w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:border-default"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                ></textarea>
                {errors.message && (
                  <p className="text-error text-xs mt-1">{t(errors.message)}</p>
                )}
              </div>
              <div className="text-center">
                <button
                  type="submit"
                  className="bg-button text-white px-4 py-2 rounded hover:bg-buttonHover"
                  disabled={isLoading}
                >
                  {t("SUBMIT")}
                </button>
              </div>
              {(successMessage && (
                <p className="text-success text-xl mt-8">{t(successMessage)}</p>
              )) ||
                (serverErrorMessage && (
                  <p className="text-error text-xl mt-8">
                    {t(serverErrorMessage)}
                  </p>
                ))}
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
