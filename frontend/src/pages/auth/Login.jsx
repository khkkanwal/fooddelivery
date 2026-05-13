import React from "react";
import { Link } from "react-router-dom";
import { Button, TextField } from "../../components/auth";

function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Welcome Back</h1>

          <p className="text-gray-500 mt-2">
            Login to continue ordering delicious food
          </p>
        </div>

        <form className="space-y-5">
          <TextField type="email" placeholder="Enter your email" />

          <TextField type="password" placeholder="Enter your password" />

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-600">
              <input type="checkbox" />
              Remember me
            </label>

            <Link
              to="/forgot-password"
              className="text-orange-500 hover:text-orange-600"
            >
              Forgot Password?
            </Link>
          </div>

          <Button>
            <span>Login</span>
          </Button>
        </form>

        <p className="text-center text-gray-600 mt-6">
          Don&apos;t have an account?{" "}
          <Link
            to="/signup"
            className="text-orange-500 font-medium hover:text-orange-600"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
