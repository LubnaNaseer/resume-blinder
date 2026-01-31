import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import headerImg from "../assets/img.png";
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";

export default function Welcome() {
  const nav = useNavigate();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 80);
    return () => clearTimeout(timer);
  }, []);

  const templates = [
    { id: 1, img: img1, title: "Simple", desc: "Clean and minimal resume template." },
    { id: 2, img: img2, title: "Professional", desc: "For corporate and office resumes." },
    { id: 3, img: img3, title: "Creative", desc: "Show your creativity visually." },
    { id: 4, img: img4, title: "Modern", desc: "Modern and stylish resume template." },
  ];

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-10">

      {/* NAVBAR */}
      <nav className={`flex items-center justify-between mb-10 py-3 px-2 border-b border-gray-700 transition-all duration-[1000ms] ease-out ${loaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}
      >
        {/* Logo */}
        <div onClick={() => nav("/")} className="text-green-400 text-2xl font-bold cursor-pointer tracking-wider">
     Resume<span className="text-white">Builder</span></div>
        {/* Right Buttons */}
        <div className="flex items-center gap-4">
          <button onClick={() => nav("/auth")} className="bg-green-600 hover:bg-green-700 px-4 py-1.5 rounded text-white font-medium text-sm transition transform hover:scale-105" >Login</button>
        </div>
      </nav>

      {/* Header Section */}
      <div
        className={`flex flex-col md:flex-row items-center justify-between mb-6 gap-6 transition-all duration-[1200ms] ease-out
     ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`} >
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Build Your Professional Resume
          </h1>
          <p className="text-gray-400 text-sm md:text-base mt-2 max-w-md ">
            Welcome to our Resume Builder, a simple and easy-to-use platform for creating professional resumes. Choose from modern and responsive templates, add your personal and professional details, and see live previews while editing. This tool is designed to help students and professionals create clean, job-ready resumes quickly and confidently.
          </p>
          <button  onClick={() => nav("/auth")} className="mt-4 bg-green-600 hover:bg-green-700 px-5 py-2 rounded text-white font-semibold  text-sm md:text-base transition transform hover:scale-105 duration-300"> Get Started </button>
        </div>

        <div className="flex-1 flex justify-center ">
          <img src={headerImg} alt="Header Illustration" className={`w-48 md:w-72 object-contain transition-all duration-[1200ms] ease-out ${loaded ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}  />
        </div>
      </div>
      {/* Templates Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {templates.map((t, index) => (
          <div key={t.id} className={`bg-gray-900 border border-green-600 rounded-lg shadow-md flex overflow-hidden cursor-pointer
    transform transition-all duration-[1200ms] ease-out   ${loaded ? "opacity-100 scale-100" : "opacity-0 scale-90"}  hover:shadow-green-500/50 hover:scale-105`} style={{ transitionDelay: `${index * 200}ms` }}>
     <img src={t.img} alt={t.title} className="w-1/3 md:w-1/4 object-cover h-full transition-all duration-[1200msz ease-out"/>
    <div className="p-3 flex flex-col justify-center">
        <h2 className="text-lg md:text-xl font-bold text-green-400">{t.title}</h2>
     <p className="text-gray-300 text-sm md:text-base mt-1">{t.desc}</p>
            </div>
          </div>
        ))}
      </div>
{/* FOOTER */}
<footer className="mt-14 border-t border-gray-700 pt-6">
  <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">

    {/* Left */}
    <p>
      © {new Date().getFullYear()}{" "}
      <span className="text-green-400 font-semibold">ResumeBuilder</span>. All rights reserved.
    </p>

    {/* Right Links */}
    <div className="flex gap-5">
      <button
        onClick={() => nav("/")}
        className="hover:text-green-400 transition"
      >
        Home
      </button>
      <button
        onClick={() => nav("/auth")}
        className="hover:text-green-400 transition"
      >
        Login
      </button>
      <button
        onClick={() => nav("/templates")}
        className="hover:text-green-400 transition"
      >
        Templates
      </button>
    </div>

  </div>
</footer>

    </div>
  );
}
