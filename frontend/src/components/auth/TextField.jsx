import React from "react";

function TextField({ type, placeholder }) {
  return (
    <div>
      <label
        htmlFor={type === "email" ? "email" : "password"}
        className="block text-sm font-medium text-gray-700 mb-1"
      >
        {type === "email" ? "Email" : "Password"}
      </label>
      <input
        type={type}
        id={type === "email" ? "email" : "password"}
        placeholder={placeholder}
        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
      />
    </div>
  );
}

export default TextField;
