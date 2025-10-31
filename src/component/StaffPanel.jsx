import React, { useState } from "react";

const StaffPanel = () => {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("Please enter your name");
      return;
    }

    const today = new Date().toLocaleDateString();
    const attendance = JSON.parse(localStorage.getItem("attendance")) || {};

    if (!attendance[today]) attendance[today] = [];

    if (!attendance[today].includes(name)) {
      attendance[today].push(name);
      localStorage.setItem("attendance", JSON.stringify(attendance));
      alert(`${name} marked as present for ${today}`);
    } else {
      alert(`${name} is already marked present`);
    }

    setName("");
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 w-80 text-center">
      <h2 className="text-xl font-semibold mb-4">Staff Attendance</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border w-full p-2 mb-3 rounded focus:outline-blue-500"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700"
        >
          Mark Present
        </button>
      </form>
    </div>
  );
};

export default StaffPanel;
