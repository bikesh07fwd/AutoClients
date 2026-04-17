// gapiInit.js
import { gapi } from "gapi-script";

const CLIENT_ID = import.meta.env.VITE_CLIENT_ID;

export const initGapiClient = () => {
  return new Promise((resolve, reject) => {
    gapi.load("client:auth2", async () => {
      try {
        await gapi.client.init({
          clientId: CLIENT_ID,
          scope: "https://www.googleapis.com/auth/gmail.send",
        });

        // ✅ Load the Gmail API explicitly
        await gapi.client.load("gmail", "v1");
        resolve();
      } catch (err) {
        console.error("Failed to initialize GAPI client:", err);
        reject(err);
      }
    });
  });
};
