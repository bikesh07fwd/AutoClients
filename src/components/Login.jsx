// Login.jsx
import React from "react";
import { GoogleLogin } from "@react-oauth/google";

function Login() {
  return (
    <div>
      <h2>Login to Continue</h2>
      <GoogleLogin
        onSuccess={(credentialResponse) => {
          console.log(credentialResponse);
          // TODO: decode and store token, fetch Gmail access etc.
        }}
        onError={() => {
          console.log("Login Failed");
        }}
      />
    </div>
  );
}

export default Login;
