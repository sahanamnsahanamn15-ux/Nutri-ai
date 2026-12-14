"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {

  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [age, setAge] = useState("");
  const [week, setWeek] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [blood, setBlood] = useState("");
  const [condition, setCondition] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();

    const userData = {
      name,
      email,
      mobile,
      age,
      week,
      height,
      weight,
      blood,
      condition,
      password,
    };

    localStorage.setItem(
      "user",
      JSON.stringify(userData)
    );

    router.push("/login");
  };
  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-100 via-white to-green-100 flex items-center justify-center p-6">

      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl p-8">

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-pink-600">
            Nutri-AI
          </h1>

          <p className="text-gray-500 mt-2">
            Create Your Pregnancy Nutrition Account
          </p>
        </div>


        <form
          onSubmit={handleRegister}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >

          <div>
            <label className="block mb-2 font-medium">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e)=>setName(e.target.value)}
              className="w-full border rounded-xl p-3"
            />
          </div>


          <div>
            <label className="block mb-2 font-medium">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              className="w-full border rounded-xl p-3"
            />
          </div>


          <div>
            <label className="block mb-2 font-medium">
              Mobile Number
            </label>

            <input
              type="tel"
              placeholder="Enter mobile number"
              value={mobile}
              onChange={(e)=>setMobile(e.target.value)}
              className="w-full border rounded-xl p-3"
            />
          </div>


          <div>
            <label className="block mb-2 font-medium">
              Age
            </label>

            <input
              type="number"
              placeholder="Enter your age"
              value={age}
              onChange={(e)=>setAge(e.target.value)}
              className="w-full border rounded-xl p-3"
            />
          </div>
          <div>
            <label className="block mb-2 font-medium">
              Pregnancy Week
            </label>

            <input
              type="number"
              placeholder="Week (1-40)"
              value={week}
              onChange={(e)=>setWeek(e.target.value)}
              className="w-full border rounded-xl p-3"
            />
          </div>


          <div>
            <label className="block mb-2 font-medium">
              Height (cm)
            </label>

            <input
              type="number"
              placeholder="Height"
              value={height}
              onChange={(e)=>setHeight(e.target.value)}
              className="w-full border rounded-xl p-3"
            />
          </div>


          <div>
            <label className="block mb-2 font-medium">
              Weight (kg)
            </label>

            <input
              type="number"
              placeholder="Weight"
              value={weight}
              onChange={(e)=>setWeight(e.target.value)}
              className="w-full border rounded-xl p-3"
            />
          </div>


          <div>
            <label className="block mb-2 font-medium">
              Blood Group
            </label>

            <select
              value={blood}
              onChange={(e)=>setBlood(e.target.value)}
              className="w-full border rounded-xl p-3"
            >
              <option>Select Blood Group</option>
              <option>A+</option>
              <option>A-</option>
              <option>B+</option>
              <option>B-</option>
              <option>AB+</option>
              <option>AB-</option>
              <option>O+</option>
              <option>O-</option>
            </select>
          </div>


          <div className="md:col-span-2">

            <label className="block mb-2 font-medium">
              Medical Conditions (Optional)
            </label>

            <textarea
              rows={3}
              placeholder="Diabetes, Thyroid, Hypertension..."
              value={condition}
              onChange={(e)=>setCondition(e.target.value)}
              className="w-full border rounded-xl p-3"
            />

          </div>
          <div className="md:col-span-2">

            <label className="block mb-2 font-medium">
              Password
            </label>

            <div className="flex">

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                className="w-full border rounded-l-xl p-3"
              />

              <button
                type="button"
                onClick={()=>setShowPassword(!showPassword)}
                className="bg-pink-600 text-white px-4 rounded-r-xl"
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>

          </div>


          <div className="md:col-span-2">

            <button
              type="submit"
              className="w-full bg-pink-600 text-white py-3 rounded-xl font-semibold hover:bg-pink-700"
            >
              Register
            </button>

          </div>
          </form>


        <p className="text-center mt-6">

          Already have an account?{" "}

          <Link
            href="/login"
            className="text-pink-600 font-semibold"
          >
            Login
          </Link>

        </p>


      </div>

    </main>
  );
}