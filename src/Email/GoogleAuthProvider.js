// src/GoogleAuthProvider.js
import { useEffect } from "react";
import { gapi } from "gapi-script";

const CLIENT_ID = import.meta.env.VITE_CLIENT_ID; // Replace with your actual client ID

export const useGoogleAuth = () => {
  useEffect(() => {
    function start() {
      gapi.client.init({
        clientId: CLIENT_ID,
        scope: "https://www.googleapis.com/auth/gmail.send",
      });
    }

    gapi.load("client:auth2", start);
  }, []);
};
