import React from "react";

function Button({ type, children }) {
  return (
    <button
      type={type || "submit"}
      className="w-full bg-orange-500 text-white py-3 rounded-lg font-medium hover:bg-orange-600 transition"
    >
      {children}
    </button>
  );
}

export default Button;
