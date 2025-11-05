import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-10">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="text-xl font-bold text-blue-600">MyWebsite</div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-700 hover:text-blue-600 focus:outline-none"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d={
                isOpen
                  ? "M6 18L18 6M6 6l12 12" 
                  : "M4 6h16M4 12h16M4 18h16" 
              }
            />
          </svg>
        </button>

        <div className="hidden md:flex space-x-6 text-gray-700 font-medium">
          <a href="#" className="hover:text-blue-600 transition-colors">Home</a>
          <a href="#" className="hover:text-blue-600 transition-colors">About</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Services</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Contact</a>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white shadow-inner border-t border-gray-100">
          <div className="flex flex-col items-start px-4 py-2 space-y-2">
            <a href="#" className="w-full text-gray-700 hover:text-blue-600 py-1">Home</a>
            <a href="#" className="w-full text-gray-700 hover:text-blue-600 py-1">About</a>
            <a href="#" className="w-full text-gray-700 hover:text-blue-600 py-1">Services</a>
            <a href="#" className="w-full text-gray-700 hover:text-blue-600 py-1">Contact</a>
          </div>
        </div>
      )}
    </nav>
  );
}
