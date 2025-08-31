import React, { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../../firebase/FirebaseConfig";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await sendPasswordResetEmail(auth, email);
      setSuccess(true);
      setTimeout(() => {
        navigate("/login");
      }, 800);
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="text-center">
      <h1>Forgot Password</h1>
      {success && <p className="text-green-500">Password reset email sent. Check your email inbox.</p>}
      {error && <p className="text-red-500">{error}</p>}
      <form onSubmit={(e) => handleSubmit(e)} className="mt-4">
        <input
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}   
          placeholder="Enter your email"
          className="border border-gray-400 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500 mb-3"
        />
        <button type="submit" className="bg-blue-500 text-white rounded-md px-4 py-2 ml-2">
          Reset Password
        </button>
      </form>
    </div>
  );
}

export default ForgotPassword;
