// lib/generateColdEmail.js
const generateColdEmail = async ({
  service,
  industry,
  tone,
  callToAction,
  clientName,
}) => {
  const prompt = `Write only a cold email (no explanation) to offer "${service}" to businesses in the "${industry}" industry. The tone should be "${tone}". End with this call to action: "${callToAction}". Do not include any summary or notes. In place of this recipient [Recipient] take the name of "${clientName}" .Just output the email. `;

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: "llama3-8b-8192",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
    }),
  });

  const data = await res.json();
  return data.choices?.[0]?.message?.content || "Failed to generate email.";
};

export default generateColdEmail;
