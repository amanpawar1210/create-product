import { useState } from "react";

export default function Card() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-100 to-gray-200">

      <div className="bg-white shadow-2xl rounded-2xl p-6 w-80 text-center transition hover:scale-105 duration-300">

        <h1 className="text-2xl font-bold text-blue-600">
          Tailwind Card 🚀
        </h1>

        <p className="text-gray-600 mt-2">
          This is a simple React component using Tailwind CSS.
        </p>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-4 w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {name && (
          <p className="text-sm text-green-600 mt-2">
            Hello, {name} 👋
          </p>
        )}

        <div className="flex items-center justify-center gap-3 mt-4">
          <button
            onClick={() => setCount(count - 1)}
            className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-700"
          >
            -
          </button>

          <span className="text-lg font-bold">{count}</span>

          <button
            onClick={() => setCount(count + 1)}
            className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-700"
          >
            +
          </button>
        </div>

        <button
          onClick={() => setShowInfo(!showInfo)}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-700 transition"
        >
          {showInfo ? "Hide Info" : "Show Info"}
        </button>

        {showInfo && (
          <div className="mt-3 text-sm text-gray-600 bg-gray-100 p-3 rounded-lg">
            <p>⚡ React + Tailwind Example</p>
            <p>🔥 Interactive UI</p>
            <p>🚀 Beginner Friendly Project</p>
          </div>
        )}

        <button
          className="mt-5 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-700 transition duration-300 w-full"
        >
          Click Me
        </button>

      </div>
    </div>
  );
}