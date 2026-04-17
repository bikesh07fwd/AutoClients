import React, { useState } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import ProposalPDF from "./ProposalPDF"; // Import your PDF component

function Generate() {
  const [input, setInput] = useState({
    clientName: "",
    service: "",
    goal: "",
  });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const handleGenerate = async () => {
    setLoading(true);
    setResult("");

    const prompt = `
You're a business consultant. Write a professional, persuasive client proposal for the following:

- Client Name: ${input.clientName}
- Service: ${input.service}
- Client's Goal: ${input.goal}

Make it sound friendly, expert-level, and easy to read.
`;

    try {
      const response = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`,
          },
          body: JSON.stringify({
            model: "llama3-8b-8192", // or try "llama3-70b-8192" if allowed
            messages: [
              {
                role: "system",
                content:
                  "You are a helpful assistant that writes client proposals.",
              },
              { role: "user", content: prompt },
            ],
            temperature: 0.7,
            max_tokens: 800,
          }),
        },
      );

      const data = await response.json();
      const generatedText = data.choices?.[0]?.message?.content;
      setResult(generatedText || "No response from AI.");
    } catch (error) {
      console.error("Error generating proposal:", error);
      setResult("❌ Failed to generate proposal.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen px-6 py-10 bg-gray-50 text-gray-900">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Proposal Generator
      </h1>

      <div className="max-w-2xl mx-auto bg-white shadow p-6 rounded-lg space-y-4">
        <input
          name="clientName"
          placeholder="Client Name"
          value={input.clientName}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded"
        />
        <input
          name="service"
          placeholder="Service Offered"
          value={input.service}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded"
        />
        <textarea
          name="goal"
          placeholder="Client's goal or need"
          value={input.goal}
          onChange={handleChange}
          rows={4}
          className="w-full border px-4 py-2 rounded"
        />

        <button
          onClick={handleGenerate}
          className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 disabled:opacity-60"
          disabled={loading}
        >
          {loading ? "Generating..." : "Generate Proposal"}
        </button>

        {result && (
          <>
            <div className="mt-6 bg-gray-100 p-4 rounded whitespace-pre-wrap">
              {result}
            </div>
            <PDFDownloadLink
              document={<ProposalPDF proposalText={result} />}
              fileName="client_proposal.pdf"
              className="inline-block mt-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              {({ loading }) =>
                loading ? "Preparing PDF..." : "📄 Download as PDF"
              }
            </PDFDownloadLink>
          </>
        )}
      </div>
    </div>
  );
}

export default Generate;
