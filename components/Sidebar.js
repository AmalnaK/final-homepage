"use client";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-800 text-white p-4 h-screen">
      <h2 className="text-xl font-bold mb-6">Sidebar</h2>
      <ul>
        <li className="mb-2 hover:bg-gray-700 p-2 rounded">Home</li>
        <li className="mb-2 hover:bg-gray-700 p-2 rounded">Profile</li>
        <li className="mb-2 hover:bg-gray-700 p-2 rounded">Settings</li>
      </ul>
    </aside>
  );
}
