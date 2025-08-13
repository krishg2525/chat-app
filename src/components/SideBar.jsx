import React from "react";
import { useState } from "react";
import { Menu, X } from "lucide-react"; // Icons

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="flex">
      {/* Sidebar */}
      <div
        className={`bg-gray-900 text-white h-screen transition-all duration-300 ${
          isOpen ? "w-64" : "w-16"
        }`}
      >
        <div className="flex justify-between items-center p-4">
          <h1 className={`text-lg font-bold ${!isOpen && "hidden"}`}>
            Chat Menu
          </h1>
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        <ul className="mt-4 space-y-2">
          <li className="px-4 py-2 hover:bg-gray-700 cursor-pointer">
            {isOpen ? "General" : "G"}
          </li>
          <li className="px-4 py-2 hover:bg-gray-700 cursor-pointer">
            {isOpen ? "Friends" : "F"}
          </li>
          <li className="px-4 py-2 hover:bg-gray-700 cursor-pointer">
            {isOpen ? "Settings" : "S"}
          </li>
        </ul>
      </div>
    </div>
  );
}
