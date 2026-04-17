import { gapi } from "gapi-script";
import { initGapiClient } from "./gapiInit"; // <- make sure you import this

export const loginWithGoogle = async () => {
  await initGapiClient(); // <- Ensure gapi is initialized before using auth2

  const auth2 = gapi.auth2.getAuthInstance();
  const user = await auth2.signIn();
  return user.getBasicProfile();
};

export const sendEmail = async ({ to, subject, body }) => {
  const message =
    `To: ${to}\r\n` +
    `Subject: ${subject}\r\n` +
    `Content-Type: text/plain; charset="UTF-8"\r\n\r\n` +
    `${body}`;

  const encodeMessage = (message) =>
    btoa(unescape(encodeURIComponent(message)))
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");

  const encodedMessage = encodeMessage(message);

  await gapi.client.gmail.users.messages.send({
    userId: "me",
    resource: {
      raw: encodedMessage,
    },
  });
};
