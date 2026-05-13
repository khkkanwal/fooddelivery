import React from "react";
import { Link } from "react-router-dom";
import { Button, TextField } from "../../components/auth";
function Signup() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Create Account</h1>

          <p className="text-gray-500 mt-2">
            Sign up to start ordering delicious food
          </p>
        </div>

        <form className="space-y-5">
          <TextField type="text" placeholder="Enter your name" />
          <TextField type="email" placeholder="Enter your email" />
          <TextField type="password" placeholder="Enter your password" />
          <TextField type="password" placeholder="Confirm your password" />

          <Button>
            <span>Sign Up</span>
          </Button>
        </form>

        <p className="text-center text-gray-600 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-orange-500 font-medium hover:text-orange-600"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
