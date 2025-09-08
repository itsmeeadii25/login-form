import React from "react";

export default function InputField({
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  className = "",
  ...props
}) {
  return (
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`w-full p-3 mb-6 border-none rounded-xl focus:ring-4 bg-white/80 text-gray-800 placeholder-gray-400 shadow-md transition ${className}`}
      {...props}
    />
  );
}
