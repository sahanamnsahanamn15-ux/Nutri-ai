"use client";

export default function UploadPage() {
  return (
    <main className="min-h-screen bg-pink-50 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-pink-600 text-center">
          📤 Upload Medical Report
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Upload your blood report or medical report for AI analysis.
        </p>

        <div className="border-2 border-dashed border-pink-300 rounded-2xl p-8 text-center">

          <p className="text-lg mb-4">
            Choose a PDF or Image
          </p>

          <input
            type="file"
            accept=".pdf,image/*"
            className="mb-6"
          />

          <button className="bg-pink-600 text-white px-6 py-3 rounded-xl hover:bg-pink-700">
            Upload Report
          </button>

        </div>

        <div className="mt-8 bg-pink-100 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-pink-700">
            🤖 AI Analysis
          </h2>

          <p className="mt-2 text-gray-600">
            Your report analysis will appear here after uploading.
          </p>
        </div>

      </div>
    </main>
  );
}