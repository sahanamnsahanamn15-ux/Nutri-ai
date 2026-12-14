"use client";

import { useEffect, useState } from "react";

export default function ProfilePage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [age, setAge] = useState("");
  const [pregnancyWeek, setPregnancyWeek] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [medicalConditions, setMedicalConditions] = useState("");
  const [address, setAddress] = useState("");
  const bmi =
  height && weight
    ? (Number(weight) / ((Number(height) / 100) * (Number(height) / 100))).toFixed(1)
    : "";

const bmiStatus =
  bmi === ""
    ? ""
    : Number(bmi) < 18.5
    ? "Underweight"
    : Number(bmi) < 25
    ? "Normal"
    : Number(bmi) < 30
    ? "Overweight"
    : "Obese";
    const progress = pregnancyWeek
  ? (Number(pregnancyWeek) / 40) * 100
  : 0;
  const healthScore =
  bmi === ""
    ? 0
    : Number(bmi) >= 18.5 && Number(bmi) <= 24.9
    ? 95
    : Number(bmi) >= 25 && Number(bmi) <= 29.9
    ? 80
    : 65;

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("profile") || "{}");

    setName(saved.name || "");
    setEmail(saved.email || "");
    setMobile(saved.mobile || "");
    setAge(saved.age || "");
    setPregnancyWeek(saved.pregnancyWeek || "");
    setBloodGroup(saved.bloodGroup || "");
    setHeight(saved.height || "");
    setWeight(saved.weight || "");
    setMedicalConditions(saved.medicalConditions || "");
    setAddress(saved.address || "");
  }, []);

  const saveProfile = () => {
    const profile = {
      name,
      email,
      mobile,
      age,
      pregnancyWeek,
      bloodGroup,
      height,
      weight,
      medicalConditions,
      address,
    };

    localStorage.setItem("profile", JSON.stringify(profile));
    alert("✅ Profile Saved Successfully!");
  };

  return (
    <main className="min-h-screen bg-pink-50 p-6">
  <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-lg p-8">

    <h1 className="text-4xl font-bold text-pink-600 text-center">
      👤 My Profile
    </h1>

    <p className="text-center text-gray-500 mt-2 mb-8">
      Manage your pregnancy information
    </p>

    <div className="flex justify-center mb-8">
      <div className="w-28 h-28 rounded-full bg-pink-100 flex items-center justify-center text-6xl">
        👩
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

      <div>
        <label className="block font-medium mb-2">Full Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your full name"
          className="w-full border rounded-xl p-3"
        />
      </div>

      <div>
        <label className="block font-medium mb-2">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="w-full border rounded-xl p-3"
        />
      </div>

      <div>
        <label className="block font-medium mb-2">Mobile Number</label>
        <input
          type="tel"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          placeholder="Enter mobile number"
          className="w-full border rounded-xl p-3"
        />
      </div>

      <div>
        <label className="block font-medium mb-2">Age</label>
        <input
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder="Enter age"
          className="w-full border rounded-xl p-3"
        />
      </div>

      <div>
        <label className="block font-medium mb-2">Pregnancy Week</label>
        <input
          type="number"
          value={pregnancyWeek}
          onChange={(e) => setPregnancyWeek(e.target.value)}
          placeholder="Week (1-40)"
          className="w-full border rounded-xl p-3"
        />
      </div>

      <div>
        <label className="block font-medium mb-2">Blood Group</label>
        <select
          value={bloodGroup}
          onChange={(e) => setBloodGroup(e.target.value)}
          className="w-full border rounded-xl p-3"
        >
          <option value="">Select Blood Group</option>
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
      <div>
        <label className="block font-medium mb-2">Height (cm)</label>
        <input
          type="number"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          placeholder="Enter height"
          className="w-full border rounded-xl p-3"
        />
      </div>

      <div>
        <label className="block font-medium mb-2">Weight (kg)</label>
        <input
          type="number"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          placeholder="Enter weight"
          className="w-full border rounded-xl p-3"
        />
      </div>

      <div className="md:col-span-2">
        <label className="block font-medium mb-2">
          Medical Conditions
        </label>

        <textarea
          rows={3}
          value={medicalConditions}
          onChange={(e) => setMedicalConditions(e.target.value)}
          placeholder="Enter medical conditions"
          className="w-full border rounded-xl p-3"
        />
      </div>

      <div className="md:col-span-2">
        <label className="block font-medium mb-2">
          Address
        </label>

        <textarea
          rows={3}
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Enter your address"
          className="w-full border rounded-xl p-3"
        />
      </div>

    </div>
    <div className="flex justify-end gap-4 mt-8">

      <button
        type="button"
        onClick={() => {
          setName("");
          setEmail("");
          setMobile("");
          setAge("");
          setPregnancyWeek("");
          setBloodGroup("");
          setHeight("");
          setWeight("");
          setMedicalConditions("");
          setAddress("");
        }}
        className="bg-gray-300 px-6 py-3 rounded-xl hover:bg-gray-400"
      >
        Clear
      </button>

      <button
        type="button"
        onClick={saveProfile}
        className="bg-pink-600 text-white px-6 py-3 rounded-xl hover:bg-pink-700"
      >
        💾 Save Profile
      </button>

    </div>

    <div className="mt-8 bg-pink-100 rounded-2xl p-6">

      <h2 className="text-2xl font-bold text-pink-700">
        📋 Profile Preview
      </h2>

      <div className="grid md:grid-cols-2 gap-4 mt-4">

        <p><strong>👤 Name:</strong> {name || "-"}</p>
        <p><strong>📧 Email:</strong> {email || "-"}</p>
        <p><strong>📱 Mobile:</strong> {mobile || "-"}</p>
        <p><strong>🎂 Age:</strong> {age || "-"}</p>
        <p><strong>🤰 Pregnancy Week:</strong> {pregnancyWeek || "-"}</p>
        <div className="md:col-span-2 mt-2">
  <p className="font-semibold">
    📈 Pregnancy Progress ({pregnancyWeek || 0}/40 Weeks)
  </p>

  <div className="w-full bg-gray-300 rounded-full h-4 mt-2">
    <div
      className="bg-pink-500 h-4 rounded-full"
      style={{ width: `${progress}%` }}
    ></div>
  </div>
</div>
        <p><strong>🩸 Blood Group:</strong> {bloodGroup || "-"}</p>
        <p><strong>📏 Height:</strong> {height || "-"} cm</p>
        <p><strong>⚖️ Weight:</strong> {weight || "-"} kg</p>
        <p>
  <strong>🧮 BMI:</strong>{" "}
  {bmi ? `${bmi} (${bmiStatus})` : "-"}
</p>
<div className="md:col-span-2 mt-4">
  <h3 className="font-bold text-green-700">
    🤖 AI Health Score
  </h3>

  <div className="w-full bg-gray-300 rounded-full h-5 mt-2">
    <div
      className="bg-green-500 h-5 rounded-full"
      style={{ width: `${healthScore}%` }}
    ></div>
  </div>

  <p className="mt-2 font-semibold">
    {healthScore}/100
  </p>
</div>

        <div className="md:col-span-2">
          <strong>🏥 Medical Conditions:</strong>
          <p>{medicalConditions || "-"}</p>
        </div>

        <div className="md:col-span-2">
          <strong>🏠 Address:</strong>
          <p>{address || "-"}</p>
        </div>

      </div>

    </div>

  </div>
</main>
);
}