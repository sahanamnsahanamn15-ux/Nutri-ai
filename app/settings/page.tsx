"use client";

export default function SettingsPage() {
  return (
    <main className="min-h-screen bg-pink-50 p-6">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-lg p-8">

        <h1 className="text-4xl font-bold text-pink-600 text-center mb-8">
          ⚙️ Settings
        </h1>

        <div className="space-y-4">

          <button className="w-full bg-pink-100 p-4 rounded-xl text-left hover:bg-pink-200">
            👤 Edit Profile
          </button>

          <button className="w-full bg-blue-100 p-4 rounded-xl text-left hover:bg-blue-200">
            🔒 Change Password
          </button>

          <button className="w-full bg-yellow-100 p-4 rounded-xl text-left hover:bg-yellow-200">
            🌙 Dark Mode
          </button>

          <button className="w-full bg-green-100 p-4 rounded-xl text-left hover:bg-green-200">
            🔔 Notifications
          </button>

          <button className="w-full bg-purple-100 p-4 rounded-xl text-left hover:bg-purple-200">
            🌐 Language
          </button>

          <button className="w-full bg-red-500 text-white p-4 rounded-xl hover:bg-red-600">
            🚪 Logout
          </button>

        </div>

      </div>
    </main>
  );
}