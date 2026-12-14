"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {

  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    const user = JSON.parse(
      localStorage.getItem("user") || "{}"
    );


    if (
      email === user.email &&
      password === user.password
    ) {

      router.push("/profile");

    } else {

      alert("Invalid email or password");

    }
  };
  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-100 via-white to-green-100 flex items-center justify-center p-6">

      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">

        <div className="text-center mb-8">

          <h1 className="text-4xl font-bold text-pink-600">
            Nutri-AI
          </h1>

          <p className="text-gray-500 mt-2">
            Pregnancy Nutrition Assistant
          </p>

        </div>


        <form
          onSubmit={handleLogin}
          className="space-y-5"
        >

          <div>

            <label className="block mb-2 font-medium">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />

          </div>


          <div>

            <label className="block mb-2 font-medium">
              Password
            </label>

            <div className="flex">

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                className="w-full border rounded-l-xl p-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
              />


              <button
                type="button"
                onClick={()=>setShowPassword(!showPassword)}
                className="bg-pink-500 text-white px-4 rounded-r-xl"
              >

                {showPassword ? "Hide" : "Show"}

              </button>

            </div>

          </div>
          <div className="flex justify-between text-sm">

            <label>
              <input
                type="checkbox"
                className="mr-2"
              />
              Remember me
            </label>


            <Link
              href="#"
              className="text-pink-600"
            >
              Forgot Password?
            </Link>

          </div>


          <button
            type="submit"
            className="w-full bg-pink-600 text-white py-3 rounded-xl font-semibold hover:bg-pink-700 transition"
          >
            Login
          </button>


        </form>


        <p className="text-center mt-6">

          Don't have an account?{" "}

          <Link
            href="/register"
            className="text-pink-600 font-semibold"
          >
            Register
          </Link>

        </p>


      </div>

    </main>
  );
}