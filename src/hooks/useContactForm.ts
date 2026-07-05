import { useState } from "react";

export function useContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleReset = () => {
    setName("");
    setEmail("");
    setMessage("");
    setErrorMessage("");
    setStatus("idle");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      console.warn("Web3Forms access key is missing. Please set NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY in your .env.local file.");
      setStatus("error");
      setErrorMessage("Configuration error: Web3Forms access key is missing. Please contact the administrator.");
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name,
          email,
          message,
          subject: `New portfolio contact form submission from ${name}`,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
        setErrorMessage(data.message || "Failed to submit message. Please try again.");
      }
    } catch (error: any) {
      console.error("Error submitting contact form:", error);
      setStatus("error");
      setErrorMessage(error?.message || "A network error occurred. Please try again.");
    }
  };

  return {
    name,
    setName,
    email,
    setEmail,
    message,
    setMessage,
    status,
    setStatus,
    errorMessage,
    handleReset,
    handleSubmit,
  };
}
