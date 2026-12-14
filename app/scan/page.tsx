"use client";

import { useState } from "react";

export default function ScanPage() {
  const [image, setImage] = useState<string | null>(null);

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.[0]) return;

    const file = e.target.files[0];
    setImage(URL.createObjectURL(file));
  };

  return (
    <main className="min-h-screen bg-green-50 flex items-center justify-center p-6">
      <div className="bg-white max-w-3xl w-full rounded-3xl shadow-xl p-8">

        <h1 className="text-3xl font-bold text-green-700 text-center">
          📷 Food Scanner
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Upload a food image to preview it.
        </p>

        <div className="border-2 border-dashed border-green-300 rounded-2xl p-8 mt-8 text-center">

          <input
            type="file"
            accept="image/*"
            onChange={handleImage}
          />

          {image && (
            <img
              src={image}
              alt="Food Preview"
              className="mt-6 w-64 h-64 object-cover rounded-xl mx-auto"
            />
          )}

        </div>

        <div className="mt-8 bg-green-100 rounded-2xl p-6">

          <h2 className="text-xl font-bold text-green-700">
            🤖 AI Food Analysis
          </h2>

          <p className="mt-2 text-gray-700">
            After connecting Gemini AI, the detected food name and nutrition details will appear here.
          </p>

        </div>

      </div>
    </main>
  );
}