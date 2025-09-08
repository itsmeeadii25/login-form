import React from "react";

export default function Button({ children, className = "", ...props }) {
  return (
    <button
      className={`px-6 py-2 rounded-xl font-semibold shadow-md transition bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white hover:from-indigo-600 hover:to-pink-600 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
