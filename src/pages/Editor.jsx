import { useLocation } from "react-router-dom";
import { useState } from "react";
import jsPDF from "jspdf";
import { db, auth } from "../firebase";
import { doc, setDoc } from "firebase/firestore";
import Swal from "sweetalert2";



export default function Editor() {
  const location = useLocation();
  const defaultTemplate = { img: "https://via.placeholder.com/600x800" };
  const selectedTemplate = location.state?.template || defaultTemplate;
  


  const [data, setData] = useState({
    name: "",
    email: "",
    mobile: "",
    profile: "",
    education: "",
    skills: "",
    experience: "",
    certificate: "",
    custom: "",
  });

  const handleChange = (e) =>
    setData({ ...data, [e.target.name]: e.target.value });

  // --- SAVE TO FIRESTORE ONLY ---
  const saveResume = async () => {
    if (!auth.currentUser) {
      Swal.fire("Error", "Please login first!", "error");
      return;
    }

    try {
      await setDoc(doc(db, "resumes", auth.currentUser.uid), {
        ...data,
        updatedAt: Date.now(),
      });

      Swal.fire({
        icon: "success",
        title: "Saved!",
        text: "Resume saved in Firestore.",
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (err) {
      console.error(err);
      Swal.fire("Error", "Could not save resume.", "error");
    }
  };

  // --- DOWNLOAD PDF ONLY (template + overlay text) --
const downloadResume = () => {
  const pdf = new jsPDF("p", "mm", "a4");
  const img = new Image();
  img.src = selectedTemplate.img;
  img.crossOrigin = "anonymous";

  img.onload = () => {
    // Template image
    pdf.addImage(img, "PNG", 0, 0, 210, 297);

    let y = 25;

    // Helper functions
    const heading = (title) => {
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(14);
      pdf.text(title, 20, y);
      y += 11;
      pdf.line(20, y, 190, y); // underline
      y += 6;
    };

    const text = (value) => {
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(11);
      const lines = pdf.splitTextToSize(value, 170);
      pdf.text(lines, 22, y);
      y += lines.length * 6 + 4;
    };

    // Name
    if (data.name) {
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(20);
      pdf.text(data.name, 20, y);
      y += 10;
    }

    // Email + Phone
    pdf.setFontSize(11);
    pdf.setFont("helvetica", "normal");

    if (data.email) {
      pdf.text(`📧 ${data.email}`, 20, y);
      y += 6;
    }

    if (data.mobile) {
      pdf.text(`📞 ${data.mobile}`, 20, y);
      y += 10;
    }

    // Sections
    if (data.profile) {
      heading("ABOUT");
      text(data.profile);
    }

    if (data.education) {
      heading("EDUCATION");
      text(data.education);
    }

    if (data.skills) {
      heading("SKILLS");
      text(data.skills);
    }

    if (data.experience) {
      heading("EXPERIENCE");
      text(data.experience);
    }

    if (data.certificate) {
      heading("CERTIFICATIONS");
      text(data.certificate);
    }

    if (data.custom) {
      heading("OTHER");
      text(data.custom);
    }

    pdf.save("resume.pdf");

    Swal.fire({
      icon: "success",
      title: "Downloaded!",
      text: "Professional resume PDF created.",
      timer: 2000,
      showConfirmButton: false,
    });
  };

  img.onerror = () => {
    Swal.fire("Error", "Could not load template image", "error");
  };
  };





  return (
  <div className="min-h-screen bg-black p-6 text-white">

    {/* PAGE CONTENT */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

      {/* LEFT: Form */}
      <div className="bg-gray-900 p-6 rounded-lg shadow-lg space-y-3 overflow-y-auto max-h-screen border border-green-700">
        <h2 className="text-xl font-bold mb-4 text-green-400">
          Fill Your Resume
        </h2>

        {Object.keys(data).map((key) =>
          key !== "custom" ? (
            key === "profile" ||
            key === "education" ||
            key === "skills" ||
            key === "experience" ? (
              <textarea
                key={key}
                name={key}
                placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
                value={data[key]}
                onChange={handleChange}
                className="w-full border border-green-600 p-2 rounded bg-black text-white h-20"
              />
            ) : (
              <input
                key={key}
                name={key}
                placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
                value={data[key]}
                onChange={handleChange}
                className="w-full border border-green-600 p-2 rounded bg-black text-white"
              />
            )
          ) : null
        )}

        <textarea
          name="custom"
          placeholder="Additional Info"
          value={data.custom}
          onChange={handleChange}
          className="w-full border border-green-600 p-2 rounded bg-black text-white h-20"
        />

        <div className="flex gap-4 mt-2">
          <button
            onClick={saveResume}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded flex-1 font-semibold"
          >
            Save to Firestore
          </button>

          <button
            onClick={downloadResume}
            className="bg-gray-800 hover:bg-gray-700 border border-green-600 text-white px-4 py-2 rounded flex-1 font-semibold"
          >
            Download PDF
          </button>
        </div>
      </div>

      {/* RIGHT: Template preview */}
      <div className="bg-gray-900 rounded-lg shadow-lg overflow-hidden relative border border-green-700 w-fit h-full max-h-screen">
        {selectedTemplate.img && (
          <img
            src={selectedTemplate.img}
            alt="template"
            className="h-270 object-cover opacity-40"
          />
        )}
        {/* Overlay text */}
  <div className="absolute top-0 left-0 w-full h-full p-19 s text-white space-y-8 ">
    {data.name && <h1 className="text-xl font-bold">{data.name}</h1>}
    {data.email && <p>📧 {data.email}</p>}
    {data.mobile && <p>📞 {data.mobile}</p>}
    {data.profile && <p className="mt-2">{data.profile}</p>}
    {data.education && <p className="mt-2">{data.education}</p>}
    {data.skills && <p className="mt-2">{data.skills}</p>}
    {data.experience && <p className="mt-2">{data.experience}</p>}
    {data.certificate && <p className="mt-2">{data.certificate}</p>}
    {data.custom && <p className="mt-2">{data.custom}</p>}
  </div>
</div>
      </div>

    </div>
  
);


}
