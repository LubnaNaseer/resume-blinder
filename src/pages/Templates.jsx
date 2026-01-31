import { useNavigate } from "react-router-dom";
import { useState } from "react";

// Import images from src/assets
import temp1 from "../assets/templet1.jpg";
import temp2 from "../assets/templet2.jpg";
import temp3 from "../assets/templet 3.png";
import temp4 from "../assets/templet4.jpg";
import temp5 from "../assets/templet 5.jpg";

const templates = [
  { id: 1, name: "Simple", img: temp1 },
  { id: 2, name: "Professional", img: temp2 },
  { id: 3, name: "Creative", img: temp3 },
  { id: 4, name: "Minimal", img: temp4 },
  { id: 5, name: "Modern", img: temp5 },
];

export default function Templates() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);

  const handleSelect = (template) => {
    setSelected(template.id);
    navigate("/editor", { state: { template } });
  };

  return (
    
  <div className="p-10 min-h-screen bg-black text-white">
    <h1 className="text-3xl font-bold mb-6 text-green-400">Choose Your Resume Template</h1>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {templates.map((t) => (
        <div key={t.id} onClick={() => handleSelect(t)}className={`cursor-pointer rounded-lg shadow-md overflow-hidden border-2 transition w-48 ${selected === t.id    ? "border-green-500 shadow-green-400/50"  : "border-gray-800" } hover:scale-105 hover:border-green-400`} >
          <img src={t.img} alt={t.name}lassName="h-64 w-48"/>
        <p className="text-center font-bold text-lg mt-2 text-green-300">{t.name}</p>
        </div>
      ))}
    </div>
  </div>
); 
};

