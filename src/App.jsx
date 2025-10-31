import React, { useState } from "react";
import StaffPanel from "./component/StaffPanel";
import AdminPanel from "./component/AdminPanel";

const App = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [password, setPassword] = useState("");

  const correctPassword = "admin123"; // change this to your own password

  const handlePasswordSubmit = (e) => {
    e.preventDefault();

    if (password === correctPassword) {
      alert("Welcome Admin ✅");
      setIsAdmin(true);
    } else {
      alert("Wrong password ❌");
    }

    setPassword("");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">🕒 Staff Attendance Panel</h1>

      {isAdmin ? (
        <AdminPanel />
      ) : (
        <>
          <StaffPanel />

          {/* Admin login section */}
          <div className="mt-8 bg-white shadow-md rounded-lg p-4 w-80 text-center">
            <p className="text-sm text-gray-600 mb-2">
              Admin? Enter password to view attendance
            </p>
            <form onSubmit={handlePasswordSubmit}>
              <input
                type="password"
                placeholder="Enter Admin Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border w-full p-2 mb-3 rounded focus:outline-green-500"
              />
              <button
                type="submit"
                className="bg-green-600 text-white w-full py-2 rounded hover:bg-green-700"
              >
                Access Admin Panel
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
};

export default App;
