import { useState } from "react";

import { GraduationCap } from "lucide-react";

import toast from "react-hot-toast";

function Login() {

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  // Dummy database
  const users = [
    {
      email: "admin@atria.edu",
      password: "123456",
      role: "admin",
    },
    {
      email: "student@atria.edu",
      password: "123456",
      role: "student",
    },
  ];

  const handleLogin = () => {

    // Empty Fields
    if (!email || !password) {

      toast.error("Please fill all fields");

      return;

    }

    // College mail validation
    if (!email.endsWith("@atria.edu")) {

      toast.error(
        "Only Atria email IDs are allowed"
      );

      return;

    }

    // Find user
    const user = users.find(
      (u) => u.email === email
    );

    // Account not found
    if (!user) {

      toast.error("Account not found");

      return;

    }

    // Wrong password
    if (user.password !== password) {

      toast.error("Incorrect password");

      return;

    }

    // Success
    toast.success("Login Successful");

    setTimeout(() => {

      // Admin Login
      if (user.role === "admin") {

        window.location.href =
          "/dashboard";

      }

      // Student Login
      else {

        window.location.href =
          "/student-dashboard";

      }

    }, 1000);

  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#1e1b4b] flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-2xl">

        {/* Logo */}
        <div className="flex flex-col items-center mb-8">

          <div className="bg-gradient-to-r from-violet-600 to-indigo-600 p-4 rounded-2xl mb-4 shadow-lg">

            <GraduationCap
              size={40}
              className="text-white"
            />

          </div>

          <h1 className="text-4xl font-bold text-white text-center">
            Smart Student Portal
          </h1>

          <p className="text-slate-400 mt-2 text-center">
            Login using your Atria email
          </p>

        </div>

        {/* Email */}
        <div className="mb-5">

          <label className="text-slate-300 text-sm">
            College Email
          </label>

          <input
            type="email"
            placeholder="example@atria.edu"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="w-full mt-2 p-4 rounded-xl bg-white/10 border border-slate-700 text-white placeholder-slate-400 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/40"
          />

        </div>

        {/* Password */}
        <div className="mb-5">

          <label className="text-slate-300 text-sm">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="w-full mt-2 p-4 rounded-xl bg-white/10 border border-slate-700 text-white placeholder-slate-400 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/40"
          />

        </div>

        {/* Forgot Password */}
        <div className="flex justify-end mb-6">

          <button className="text-violet-400 text-sm hover:text-violet-300 transition">

            Forgot Password?

          </button>

        </div>

        {/* Login Button */}
        <button
          onClick={handleLogin}
          className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white py-4 rounded-xl font-semibold text-lg hover:scale-105 hover:shadow-xl transition duration-300"
        >

          Continue

        </button>

        {/* Demo Credentials */}
        <div className="mt-6 bg-white/5 border border-white/10 rounded-2xl p-4 text-sm">

          <h3 className="text-violet-400 font-semibold mb-3">
            Demo Accounts
          </h3>

          <p className="text-slate-300">
            Admin:
            <span className="text-white ml-2">
              admin@atria.edu
            </span>
          </p>

          <p className="text-slate-300 mt-2">
            Student:
            <span className="text-white ml-2">
              student@atria.edu
            </span>
          </p>

          <p className="text-slate-400 mt-3">
            Password for both: 123456
          </p>

        </div>

        {/* Footer */}
        <p className="text-center text-slate-500 mt-6 text-sm">
          © 2026 Smart Student Management System
        </p>

      </div>

    </div>

  );
}

export default Login;