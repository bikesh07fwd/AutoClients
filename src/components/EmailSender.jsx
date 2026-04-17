import React from "react";
import { loginWithGoogle, sendEmail } from "../Email/SendEmail";

const EmailSender = () => {
  const handleSend = async () => {
    try {
      await loginWithGoogle();
      await sendEmail({
        to: "bikesh07fwd@gmail.com",
        subject: "Let's Work Together!",
        body: "Hi Sarah,\n\nI loved your portfolio. Let’s talk more!\n\nRegards,\nBikesh",
      });
      alert("Email sent!");
    } catch (err) {
      console.error(err);
      alert("Failed to send email.");
    }
  };

  return (
    <button
      onClick={handleSend}
      className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
    >
      Send Cold Email
    </button>
  );
};

export default EmailSender;
