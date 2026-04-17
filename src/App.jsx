import React, { useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import LandingPage from "./components/Landing";
import Generate from "./components/Generate";
import ColdEmail from "./components/ColdEmail";
// import { useGoogleAuth } from "./Email/GoogleAuthProvider";
import EmailSender from "./components/EmailSender";
import Login from "./components/Login";
// import { initGapi } from "./Email/SendEmail";
import { initGapiClient } from "./Email/gapiInit"; // 👈 Add this
import ClientDashboard from "./components/AutoCrm/ClientDashboard";

// In <Routes>...

function App() {
  // useGoogleAuth();

  // useEffect(() => {
  //   initGapi();
  // }, []);

  useEffect(() => {
    initGapiClient(); // 👈 Initialize GAPI on load
  }, []);

  return (
    <BrowserRouter>
      {/* <Login /> */}

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/generate-proposal" element={<Generate />} />
        <Route path="/cold-email" element={<ColdEmail />} />
        <Route path="/crm" element={<ClientDashboard />} />
      </Routes>
      {/* <EmailSender /> */}
    </BrowserRouter>
  );
}

export default App;
