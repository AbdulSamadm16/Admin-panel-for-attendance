import React from "react";

const staffList = ["Ravi", "Priya", "Arun", "Meena", "John", "Sara"]; // example staff names

const AdminPanel = () => {
  const today = new Date().toLocaleDateString();
  const attendance = JSON.parse(localStorage.getItem("attendance")) || {};
  const present = attendance[today] || [];
  const absent = staffList.filter((staff) => !present.includes(staff));

  const handleClear = () => {
    if (window.confirm("Clear today's attendance?")) {
      const updated = { ...attendance };
      delete updated[today];
      localStorage.setItem("attendance", JSON.stringify(updated));
      window.location.reload();
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 w-96">
      <h2 className="text-2xl font-semibold mb-3">Admin Dashboard</h2>
      <p className="text-gray-500 mb-4">Date: {today}</p>

      <h3 className="text-lg font-bold mb-2">✅ Present</h3>
      <ul className="mb-4 list-disc list-inside">
        {present.length ? (
          present.map((n) => <li key={n}>{n}</li>)
        ) : (
          <p className="text-gray-500">No one marked attendance yet.</p>
        )}
      </ul>

      <h3 className="text-lg font-bold mb-2">❌ Absent</h3>
      <ul className="list-disc list-inside mb-6">
        {absent.length ? (
          absent.map((n) => <li key={n}>{n}</li>)
        ) : (
          <p className="text-gray-500">Everyone is present 🎉</p>
        )}
      </ul>

      <button
        onClick={handleClear}
        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
      >
        Clear Today’s Attendance
      </button>
    </div>
  );
};

export default AdminPanel;
