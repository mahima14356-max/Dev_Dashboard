import React, { useState } from "react";
import data from "../data/data.json";
import { generateInsights } from "../utils/generateInsights";

const Dashboard = () => {
  const [selectedDev, setSelectedDev] = useState(data[0] || null);

  if (!selectedDev) {
    return <p className="p-6">Loading...</p>;
  }

  const { insights, actions } = generateInsights(selectedDev.metrics || {});

  const getColor = (key, value) => {
    if (
      (key === "cycle_time" && value > 5) ||
      (key === "lead_time" && value > 4) ||
      (key === "bug_rate" && value > 3)
    ) {
      return "text-red-500";
    }
    if (
      (key === "cycle_time" && value > 4) ||
      (key === "lead_time" && value > 3)
    ) {
      return "text-yellow-500";
    }
    return "text-green-600";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-indigo-500 p-8">

      {/* Glass Container */}
      <div className="max-w-6xl mx-auto bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-xl">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              {selectedDev.name}
            </h1>
            <p className="text-gray-600">{selectedDev.team}</p>
          </div>

          <select
            className="px-3 py-2 border rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
            value={selectedDev.developer_id}
            onChange={(e) => {
              const dev =
                data.find(d => d.developer_id === e.target.value) || data[0];
              setSelectedDev(dev);
            }}
          >
            {data.map(dev => (
              <option key={dev.developer_id} value={dev.developer_id}>
                {dev.name}
              </option>
            ))}
          </select>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
          {Object.entries(selectedDev.metrics || {}).map(([key, value]) => (
            <div
              key={key}
              className="bg-white rounded-xl p-4 shadow-md hover:scale-105 transition duration-200 text-center"
            >
              <p className="text-xs text-gray-500 uppercase mb-1">
                {key.replace(/_/g, " ")}
              </p>
              <p className={`text-2xl font-bold ${getColor(key, value)}`}>
                {value}
              </p>
            </div>
          ))}
        </div>

        {/* Insights + Actions */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* Insights */}
          <div className="bg-white rounded-xl p-5 shadow-md">
            <h2 className="text-lg font-semibold mb-3 text-gray-800 border-b pb-2">
              Insights
            </h2>
            <ul className="space-y-3 text-sm">
              {insights.length > 0 ? (
                insights.map((i, idx) => (
                  <li
                    key={idx}
                    className="bg-red-50 text-red-600 px-3 py-2 rounded-lg"
                  >
                    • {i}
                  </li>
                ))
              ) : (
                <p className="text-gray-400">No issues detected ✅</p>
              )}
            </ul>
          </div>

          {/* Actions */}
          <div className="bg-white rounded-xl p-5 shadow-md">
            <h2 className="text-lg font-semibold mb-3 text-gray-800 border-b pb-2">
              Recommended Actions
            </h2>
            <ul className="space-y-3 text-sm">
              {actions.length > 0 ? (
                actions.map((a, idx) => (
                  <li
                    key={idx}
                    className="bg-green-50 text-green-700 px-3 py-2 rounded-lg"
                  >
                    • {a}
                  </li>
                ))
              ) : (
                <p className="text-gray-400">All good 🚀</p>
              )}
            </ul>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Dashboard;