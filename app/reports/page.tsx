"use client";

import { useEffect, useState } from "react";
import jsPDF from "jspdf";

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

export default function ReportsPage() {
  const [history, setHistory] = useState<FoodItem[]>([]);

  useEffect(() => {
    const data = JSON.parse(
      localStorage.getItem("foodHistory") || "[]"
    );

    setHistory(data);
  }, []);
  const calories = history.reduce(
    (sum, item) => sum + Number(item.calories || 0),
    0
  );

  const protein = history.reduce(
    (sum, item) => sum + Number(item.protein || 0),
    0
  );

  const carbs = history.reduce(
    (sum, item) => sum + Number(item.carbs || 0),
    0
  );

  const fat = history.reduce(
    (sum, item) => sum + Number(item.fat || 0),
    0
  );

  const nutritionScore =
    calories >= 1800 &&
    protein >= 60 &&
    carbs >= 200
      ? 95
      : calories >= 1200
      ? 80
      : 60;


  const generatePDF = () => {
    const doc = new jsPDF();

    doc.text("Nutri-AI Nutrition Report", 20, 20);

    doc.text(`Calories: ${calories} kcal`, 20, 40);
    doc.text(`Protein: ${protein.toFixed(1)} g`, 20, 50);
    doc.text(`Carbs: ${carbs.toFixed(1)} g`, 20, 60);
    doc.text(`Fat: ${fat.toFixed(1)} g`, 20, 70);
    doc.text(`Nutrition Score: ${nutritionScore}/100`, 20, 80);

    let y = 100;

    history.forEach((item, index) => {
      doc.text(
        `${index + 1}. ${item.food} - ${item.calories} kcal`,
        20,
        y
      );

      y += 10;
    });

    doc.save("Nutri-AI-Nutrition-Report.pdf");
  };
  return (
    <main className="min-h-screen bg-gradient-to-br from-green-100 via-white to-pink-100 p-6">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-5xl font-bold text-center text-green-700">
          📊 Nutrition Report
        </h1>

        <button
          onClick={generatePDF}
          className="bg-green-600 text-white px-6 py-3 rounded-xl mt-6 block mx-auto hover:bg-green-700"
        >
          📄 Download PDF Report
        </button>

        <p className="text-center text-gray-600 mt-3">
          AI Powered Daily Nutrition Analysis
        </p>

      </div>

    </main>
  );
}