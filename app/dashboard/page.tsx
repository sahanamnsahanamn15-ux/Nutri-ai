"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type FoodItem = {
  food: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber?: number;
  sugar?: number;
  date: string;
};

export default function Dashboard() {
  const [history, setHistory] = useState<FoodItem[]>([]);
  const [userName, setUserName] = useState("User");
  const [water, setWater] = useState(0);

  useEffect(() => {
    const savedHistory = JSON.parse(
      localStorage.getItem("foodHistory") || "[]"
    );

    setHistory(savedHistory);

    const profile = JSON.parse(
      localStorage.getItem("profile") || "{}"
    );

    if (profile.name) {
      setUserName(profile.name);
    }

    const savedWater = Number(
      localStorage.getItem("water") || "0"
    );

    setWater(savedWater);

  }, []);

  useEffect(() => {
    localStorage.setItem("water", water.toString());
  }, [water]);

  const totalCalories = history.reduce(
    (sum, item) => sum + Number(item.calories || 0),
    0
  );

  const totalProtein = history.reduce(
    (sum, item) => sum + Number(item.protein || 0),
    0
  );

  const totalCarbs = history.reduce(
    (sum, item) => sum + Number(item.carbs || 0),
    0
  );

  const totalFat = history.reduce(
    (sum, item) => sum + Number(item.fat || 0),
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-pink-100 p-6">
  <div className="max-w-7xl mx-auto">

    {/* Header */}

    <div className="bg-white rounded-3xl shadow-xl p-8">

      <h1 className="text-5xl font-bold text-green-700">
        🥗 Nutri-AI Dashboard
      </h1>

      <p className="text-xl mt-3 text-gray-600">
        Welcome back,
        <span className="font-bold text-pink-600">
          {" "}{userName}
        </span> 👋
      </p>

      <p className="mt-2 text-gray-500">
        Your AI Powered Pregnancy Nutrition Assistant
      </p>

    </div>

    {/* Nutrition Cards */}

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">

      <div className="bg-gradient-to-r from-orange-400 to-red-500 text-white rounded-3xl shadow-xl p-6 hover:scale-105 transition">

        <p className="text-lg">🔥 Calories</p>

        <h2 className="text-4xl font-bold mt-3">
          {totalCalories}
        </h2>

        <p className="mt-2">kcal</p>

      </div>

      <div className="bg-gradient-to-r from-blue-400 to-cyan-500 text-white rounded-3xl shadow-xl p-6 hover:scale-105 transition">

        <p className="text-lg">💪 Protein</p>

        <h2 className="text-4xl font-bold mt-3">
          {totalProtein.toFixed(1)}
        </h2>

        <p className="mt-2">grams</p>

      </div>

      <div className="bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-3xl shadow-xl p-6 hover:scale-105 transition">

        <p className="text-lg">🍞 Carbs</p>

        <h2 className="text-4xl font-bold mt-3">
          {totalCarbs.toFixed(1)}
        </h2>

        <p className="mt-2">grams</p>

      </div>

      <div className="bg-gradient-to-r from-pink-400 to-purple-500 text-white rounded-3xl shadow-xl p-6 hover:scale-105 transition">

        <p className="text-lg">🥑 Fat</p>

        <h2 className="text-4xl font-bold mt-3">
          {totalFat.toFixed(1)}
        </h2>

        <p className="mt-2">grams</p>

      </div>

    </div>
    {/* Water Intake */}

    <div className="bg-white rounded-3xl shadow-xl p-6 mt-8">

      <h2 className="text-2xl font-bold text-blue-600">
        💧 Water Intake
      </h2>

      <div className="w-full bg-gray-200 rounded-full h-6 mt-5">
        <div
          className="bg-blue-500 h-6 rounded-full transition-all duration-500"
          style={{ width: `${(water / 2500) * 100}%` }}
        ></div>
      </div>

      <p className="mt-3 text-gray-600">
        {water} ml of 2500 ml completed
      </p>

      <div className="flex gap-3 mt-5">

        <button
          onClick={() => setWater(Math.min(water + 250, 2500))}
          className="bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700"
        >
          +250 ml
        </button>

        <button
          onClick={() => setWater(Math.max(water - 250, 0))}
          className="bg-yellow-500 text-white px-5 py-2 rounded-xl hover:bg-yellow-600"
        >
          -250 ml
        </button>

        <button
          onClick={() => setWater(0)}
          className="bg-red-500 text-white px-5 py-2 rounded-xl hover:bg-red-600"
        >
          Reset
        </button>

      </div>

    </div>
    {/* Recent Foods */}

    <div className="bg-white rounded-3xl shadow-xl p-6 mt-8">

      <h2 className="text-2xl font-bold text-green-700 mb-5">
        🍎 Recent Foods
      </h2>

      {history.length === 0 ? (

        <p className="text-gray-500">
          No foods searched yet.
        </p>

      ) : (

        history.slice(0, 5).map((item, index) => (

          <div
            key={index}
            className="flex justify-between items-center border-b py-3"
          >

            <div>
              <h3 className="font-semibold text-lg">
                {item.food}
              </h3>

              <p className="text-gray-500 text-sm">
                {item.date}
              </p>
            </div>

            <div className="text-right">

              <p className="font-bold text-green-600">
                🔥 {item.calories} kcal
              </p>

              <p className="text-sm text-gray-500">
                💪 {item.protein}g | 🍞 {item.carbs}g | 🥑 {item.fat}g
              </p>

            </div>

          </div>

        ))

      )}

    </div>

    {/* AI Recommendation */}

    <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-3xl shadow-xl p-8 mt-8">

      <h2 className="text-3xl font-bold">
        🤖 AI Pregnancy Recommendation
      </h2>

      <p className="mt-4 text-lg">
        ✔ Eat iron-rich foods like spinach, lentils and beans.
      </p>

      <p className="mt-2 text-lg">
        ✔ Include calcium-rich foods like milk, curd and cheese.
      </p>

      <p className="mt-2 text-lg">
        ✔ Drink at least 2.5 litres of water daily.
      </p>

      <p className="mt-2 text-lg">
        ✔ Include seasonal fruits rich in Vitamin C.
      </p>

    </div>
    {/* Quick Actions */}

    <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-8">

      <Link
        href="/search"
        className="bg-green-600 text-white rounded-2xl p-5 text-center font-bold hover:scale-105 transition"
      >
        🔍 Search Food
      </Link>

      <Link
        href="/upload"
        className="bg-blue-600 text-white rounded-2xl p-5 text-center font-bold hover:scale-105 transition"
      >
        📤 Upload
      </Link>

      <Link
        href="/scan"
        className="bg-orange-500 text-white rounded-2xl p-5 text-center font-bold hover:scale-105 transition"
      >
        📷 Scan
      </Link>

      <Link
        href="/reports"
        className="bg-purple-600 text-white rounded-2xl p-5 text-center font-bold hover:scale-105 transition"
      >
        📊 Reports
      </Link>

    </div>

    {/* Nutrition Progress */}

    <div className="bg-white rounded-3xl shadow-xl p-6 mt-8">

      <h2 className="text-2xl font-bold text-green-700 mb-6">
        📈 Nutrition Progress
      </h2>

      <div className="space-y-5">

        <div>
          <div className="flex justify-between">
            <span>Calories</span>
            <span>{totalCalories}/2000 kcal</span>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
            <div
              className="bg-red-500 h-3 rounded-full"
              style={{
                width: `${Math.min((totalCalories / 2000) * 100, 100)}%`,
              }}
            ></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between">
            <span>Protein</span>
            <span>{totalProtein.toFixed(1)}/75 g</span>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
            <div
              className="bg-blue-500 h-3 rounded-full"
              style={{
                width: `${Math.min((totalProtein / 75) * 100, 100)}%`,
              }}
            ></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between">
            <span>Carbs</span>
            <span>{totalCarbs.toFixed(1)}/300 g</span>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
            <div
              className="bg-green-500 h-3 rounded-full"
              style={{
                width: `${Math.min((totalCarbs / 300) * 100, 100)}%`,
              }}
            ></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between">
            <span>Fat</span>
            <span>{totalFat.toFixed(1)}/70 g</span>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
            <div
              className="bg-pink-500 h-3 rounded-full"
              style={{
                width: `${Math.min((totalFat / 70) * 100, 100)}%`,
              }}
            ></div>
          </div>
        </div>

      </div>

    </div>

    {/* Footer */}

    <footer className="text-center text-gray-500 mt-10 pb-8">
      ❤️ Nutri-AI • AI Powered Pregnancy Nutrition Assistant
    </footer>

  </div>
</div>
);
}