import React from "react";
import { TextField, Button } from "../../components/auth";
import { Link } from "react-router-dom";

function ForgotPassword() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
          <h2 className="my-6 text-center text-3xl font-extrabold text-gray-900">
            Forgot Your Password?
          </h2>
          <p className="my-2 text-center text-sm text-gray-600">
            No worries! Just enter your email and we will send you a reset link.
          </p>
          <TextField type="email" placeholder="Enter your email" />
          <div className="my-4">
            <Button>
              <span>Send Reset Link</span>
            </Button>
            <Link
              to="/login"
              className="text-orange-500 hover:text-orange-600 text-right block mt-4"
            >
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
