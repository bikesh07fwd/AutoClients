// // src/components/AutoCRM/ClientCard.jsx
// import React from "react";

// const ClientCard = ({ client }) => {
//   return (
//     <div className="p-4 border rounded-lg shadow-sm bg-white hover:shadow-md transition">
//       <h3 className="text-lg font-semibold">{client.name}</h3>
//       <p className="text-sm text-gray-600">{client.company}</p>
//       <p className="text-sm">
//         Status: <span className="font-medium">{client.status}</span>
//       </p>
//       <p className="text-sm">Last Contact: {client.lastContact}</p>
//       <div className="flex gap-2 mt-2 flex-wrap">
//         {client.tags.map((tag, idx) => (
//           <span
//             key={idx}
//             className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded-full"
//           >
//             {tag}
//           </span>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ClientCard;

import React, { useState } from "react";
import { initGapiClient } from "../../Email/gapiInit"; // adjust path if needed
import generateColdEmail from "../generateColdEmail";
import { sendEmail } from "../../Email/SendEmail";

function ClientCard({ client }) {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleSendEmail = async () => {
    setLoading(true);
    setStatus("Generating...");

    try {
      // Step 1: Initialize gapi
      await initGapiClient();

      // Step 2: Generate AI email
      const aiEmail = await generateColdEmail({
        service: client.service,
        industry: client.industry,
        tone: "Professional",
        callToAction: client.callToAction,
      });

      // Step 3: Send email using Gmail API
      await sendEmail({
        to: client.email,
        subject: `Proposal for ${client.service} at ${client.company}`,
        body: aiEmail.replace("[Your Name]", "Bikesh"),
      });

      setStatus("Email sent successfully ✅");
    } catch (error) {
      console.error(error);
      setStatus("Failed to send ❌");
    }

    setLoading(false);
  };

  return (
    <div className="border p-4 rounded shadow mb-4">
      <h3 className="text-lg font-bold">{client.name}</h3>
      <p>
        <strong>Company:</strong> {client.company}
      </p>
      <p>
        <strong>Industry:</strong> {client.industry}
      </p>
      <p>
        <strong>Service:</strong> {client.service}
      </p>

      <button
        onClick={handleSendEmail}
        disabled={loading}
        className="mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        {loading ? "Sending..." : "Send Cold Email"}
      </button>

      {status && <p className="mt-2 text-sm text-gray-700">{status}</p>}
    </div>
  );
}

export default ClientCard;
