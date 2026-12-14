"use client";

import { useState } from "react";

export default function Home() {
  const [food, setFood] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const searchFood = async () => {
    if (!food) return;

    setLoading(true);

    const response = await fetch("/api/food", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ food }),
    });

    const data = await response.json();

    setResult(data.nutrition || data.error);
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-100 via-white to-emerald-100 p-8">

      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="text-center mt-10">
          <h1 className="text-5xl font-bold text-green-700">
            🥗 Nutri-AI
          </h1>

          <p className="text-gray-600 mt-3 text-lg">
            Your AI-powered nutrition assistant
          </p>
        </div>


        {/* Search Card */}
        <div className="mt-10 bg-white shadow-xl rounded-3xl p-8">

          <h2 className="text-2xl font-semibold mb-5">
            🔍 Analyze Your Food
          </h2>


          <div className="flex gap-3">

            <input
              className="flex-1 border rounded-xl p-4 outline-none focus:ring-2 focus:ring-green-400"
              placeholder="Enter food name (Example: Apple)"
              value={food}
              onChange={(e)=>setFood(e.target.value)}
            />


            <button
              onClick={searchFood}
              className="bg-green-600 text-white px-8 rounded-xl hover:bg-green-700"
            >
              {loading ? "Analyzing..." : "Analyze"}
            </button>

          </div>

        </div>


        {/* Result */}
        <div className="mt-8 bg-white shadow-xl rounded-3xl p-8">

          <h2 className="text-2xl font-semibold mb-4">
            🍎 Nutrition Report
          </h2>


          {result ? (
            <p className="whitespace-pre-line text-gray-700">
              {result}
            </p>
          ) : (
            <p className="text-gray-400">
              Your nutrition details will appear here...
            </p>
          )}

        </div>


        {/* Features */}
        <div className="grid md:grid-cols-3 gap-5 mt-10">

          <div className="bg-white p-6 rounded-2xl shadow">
            🤖
            <h3 className="font-bold mt-2">AI Analysis</h3>
            <p className="text-gray-600">
              Smart food analysis using Gemini AI
            </p>
          </div>


          <div className="bg-white p-6 rounded-2xl shadow">
            🥗
            <h3 className="font-bold mt-2">Nutrition Tracking</h3>
            <p className="text-gray-600">
              Understand calories and nutrients
            </p>
          </div>


          <div className="bg-white p-6 rounded-2xl shadow">
            ❤️
            <h3 className="font-bold mt-2">Healthy Choices</h3>
            <p className="text-gray-600">
              Get personalized health insights
            </p>
          </div>

        </div>

      </div>

    </main>
  );
}