import { useState } from "react";
import { auth } from "../firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword} from "firebase/auth";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom"; 
import headerImg  from "../assets/img.png"

export default function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  // -------- SIGNUP --------
  const signup = () => {
    if (!email || !password) {
      Swal.fire("Error", "Email and Password required!", "error");
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then(() => {
        Swal.fire("Success", "Account created successfully!", "success");
        nav("/templates");
      })
      .catch((err) => {
        Swal.fire("Error", err.message, "error");
      });
  };

  // -------- LOGIN --------
  const login = () => {
    if (!email || !password) {
      Swal.fire("Error", "Email and Password required!", "error");
      return;
    }

    signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        Swal.fire("Welcome", "Login successful!", "success");
        nav("/templates");
      })
      .catch((err) => {
        Swal.fire("Error", err.message, "error");
      });
  };

 return (
  <div className="flex items-center justify-center min-h-screen bg-black text-white px-4">
    <div className="flex flex-col md:flex-row bg-gray-900 border border-green-700 rounded-xl shadow-lg overflow-hidden max-w-4xl w-full ">

      {/* Left Side: Image */}
      <div className="hidden md:flex md:w-1/2 bg-green-700 items-center justify-center">
        <img
          src={headerImg} 
          alt="Login Illustration"
          className="w-3/4 object-contain"
        />
      </div>

      {/* Right Side: Form */}
      <div className="w-full md:w-1/2 p-6 flex flex-col justify-center gap-4">

        <h1 className="text-3xl font-bold text-green-400 text-center md:text-left">
          ResumeBuilder
        </h1>
        <p className="text-gray-400 text-sm md:text-left text-center">
          Secure Login & Signup
        </p>

        {/* Trust Badges */}
        <div className="flex justify-center md:justify-start gap-3 mt-4 text-xs">
          <span className="px-3 py-1 bg-black border border-green-600 rounded-full text-green-400">
            🔐 Secure Auth
          </span>
          <span className="px-3 py-1 bg-black border border-green-600 rounded-full text-green-400">
            ✔ Firebase Verified
          </span>
        </div>

        {/* Form Inputs */}
        <div className="flex flex-col gap-4 mt-6">
          <input
            type="email"
            placeholder="Email address"
            className="p-3 rounded bg-black border border-green-600 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input type="password" placeholder="Password" className="p-3 rounded bg-black border border-green-600 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* Buttons */}
      <button onClick={signup}className="bg-green-600 hover:bg-green-700 py-2 rounded font-semibold transition transform hover:scale-105" >Create Account</button>

<button onClick={login} className="bg-gray-800 hover:bg-gray-700 border border-green-600 py-2 rounded transition transform hover:scale-105" >Login</button>
        </div>

        {/* Footer Note */}
        <p className="text-center md:text-left text-xs text-gray-500 mt-6">
          Your data is encrypted and securely stored.
        </p>
      </div>
    </div>
  </div>
);



 
}
