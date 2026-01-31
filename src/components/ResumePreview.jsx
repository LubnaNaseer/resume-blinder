import { useState } from "react";
import { auth } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "firebase/auth";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const signup = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      Swal.fire("Success", "Account created!", "success");
      nav("/templates");
    } catch (err) {
      Swal.fire("Error", err.message, "error");
    }
  };

  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      Swal.fire("Welcome", "Login success!", "success");
      nav("/templates");
    } catch (err) {
      Swal.fire("Error", err.message, "error");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4 bg-gray-900">
      <h1 className="text-3xl font-bold">Login / Signup</h1>

      <input
        className="p-3 rounded bg-gray-800 w-72 text-white"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        className="p-3 rounded bg-gray-800 w-72 text-white"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        onClick={signup}
        className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded w-72"
      >
        Signup
      </button>

      <button
        onClick={login}
        className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded w-72"
      >
        Login
      </button>
    </div>
  );
}
