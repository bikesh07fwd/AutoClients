// components/ColdEmail.jsx
import React, { useState } from "react";
import generateColdEmail from "./generateColdEmail";
import { sendEmail, loginWithGoogle } from "../Email/SendEmail";

function ColdEmail() {
  const [form, setForm] = useState({
    service: "",
    industry: "",
    tone: "Professional",
    callToAction: "",
  });

  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleGenerate = async () => {
    setLoading(true);
    const email = await generateColdEmail(form);
    setResult(email);
    const personalized = email.replaceAll("[Your Name]", "Bikesh"); //now
    setResult(personalized); //now

    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">Cold Email Generator</h2>

      <input
        type="text"
        name="service"
        placeholder="What service are you offering?"
        value={form.service}
        onChange={handleChange}
        className="mb-4 w-full p-2 border rounded"
      />

      <input
        type="text"
        name="industry"
        placeholder="Target industry (e.g., Real Estate, Fashion)"
        value={form.industry}
        onChange={handleChange}
        className="mb-4 w-full p-2 border rounded"
      />

      <select
        name="tone"
        value={form.tone}
        onChange={handleChange}
        className="mb-4 w-full p-2 border rounded"
      >
        <option>Professional</option>
        <option>Friendly</option>
        <option>Persuasive</option>
        <option>Confident</option>
      </select>

      <input
        type="text"
        name="callToAction"
        placeholder="Call to action (e.g., Book a free call)"
        value={form.callToAction}
        onChange={handleChange}
        className="mb-4 w-full p-2 border rounded"
      />

      <input
        type="text"
        name="clientName"
        placeholder="Client First Name (Optional)"
        value={form.clientName}
        onChange={handleChange}
        className="mb-4 w-full p-2 border rounded"
      />

      {/* now */}
      <input
        type="email"
        name="recipient"
        placeholder="Recipient email (e.g., client@example.com)"
        value={form.recipient || ""}
        onChange={(e) => setForm({ ...form, recipient: e.target.value })}
        className="mb-4 w-full p-2 border rounded"
      />
      {/* now */}

      <button
        onClick={handleGenerate}
        disabled={loading}
        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
      >
        {loading ? "Generating..." : "Generate Cold Email"}
      </button>

      {/* {result && (
        <div className="mt-6 whitespace-pre-wrap bg-gray-100 p-4 rounded">
          {result}
        </div>
      )} */}

      {result && (
        <div className="mt-6 whitespace-pre-wrap bg-gray-100 p-4 rounded">
          <p>{result}</p>

          <button
            onClick={async () => {
              try {
                await loginWithGoogle();
                await sendEmail({
                  to: form.recipient,
                  subject: `Proposal for ${form.service}`,
                  body: result,
                });
                alert("Cold email sent successfully!");
              } catch (err) {
                console.error("Failed to send email:", err);
                alert("Failed to send email. Check console for details.");
              }
            }}
            className="mt-4 bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
          >
            Send Cold Email
          </button>
        </div>
      )}
    </div>
  );
}

export default ColdEmail;
