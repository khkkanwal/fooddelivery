import React from "react";

function Footer() {
  return (
    <div className="bg-gray-800 text-white py-6 mt-12">
      <div className="container mx-auto px-4">
        <p className="text-center">
          &copy; {new Date().getFullYear()} Your Food Delivery. All rights
          reserved.
        </p>
      </div>
    </div>
  );
}

export default Footer;
