import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function History() {
  const [history, setHistory] = useState([]);
  const [claims, setClaims] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const h = JSON.parse(localStorage.getItem("history")) || [];
    const c = JSON.parse(localStorage.getItem("recentClaims")) || [];
    setHistory(h);
    setClaims(c);
  }, []);

  // 🔢 CALCULATIONS
  const totalClaims = claims.length;
  const totalAmount = claims.reduce((sum, c) => {
    return sum + parseInt(c.amount.replace(/[^\d]/g, ""));
  }, 0);
return (
  <section className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-teal-100 py-12 px-4">

    {/* HEADER */}
    <div className="text-center mb-12">
      <h1 className="text-4xl font-bold text-teal-700">
        Claims History
      </h1>
      <p className="text-gray-500 mt-2">
        AI-powered automatic claim processing
      </p>
    </div>

    {/* BACK BUTTON */}
    <div className="max-w-6xl mx-auto mb-8">
      <button
        onClick={() => navigate("/dashboard")}
        className="bg-white border border-teal-600 text-teal-700 px-5 py-2 rounded-lg hover:bg-teal-50 transition"
      >
        ← Back to Dashboard
      </button>
    </div>

    {/* STATS CARDS */}
    <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">

      {/* TOTAL AMOUNT */}
      <div className="bg-white p-6 rounded-2xl shadow-md text-center hover:shadow-lg transition">
        <p className="text-gray-500 text-sm">Total Amount Claimed</p>
        <h2 className="text-3xl font-bold text-teal-700 mt-2">
          ₹{totalAmount}
        </h2>
        <p className="text-gray-400 text-sm mt-1">this month</p>
      </div>

      {/* TOTAL CLAIMS */}
      <div className="bg-white p-6 rounded-2xl shadow-md text-center hover:shadow-lg transition">
        <p className="text-gray-500 text-sm">Total Claims</p>
        <h2 className="text-3xl font-bold mt-2">
          {totalClaims}
        </h2>
      </div>

      {/* APPROVAL */}
      <div className="bg-white p-6 rounded-2xl shadow-md text-center hover:shadow-lg transition">
        <p className="text-gray-500 text-sm">Approval Rate</p>
        <h2 className="text-3xl font-bold text-green-600 mt-2">
          100%
        </h2>
        <span className="text-xs text-green-500">Auto Approved</span>
      </div>
    </div>

    {/* CLAIM LIST */}
    <div className="max-w-3xl mx-auto">

      <h3 className="text-2xl font-semibold mb-6 text-gray-700">
        Recent Claims
      </h3>

      {claims.length === 0 ? (
        <div className="bg-white p-6 rounded-xl text-center text-gray-500 shadow">
          No claims yet
        </div>
      ) : (
        <div className="space-y-4">
          {claims.map((c, i) => (
            <div
              key={i}
              className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition flex justify-between items-center"
            >
              {/* LEFT */}
              <div>
                <p className="font-semibold text-lg">
                  {c.event}
                </p>

                <p className="text-gray-400 text-sm">
                  {c.date}
                </p>

                <span className="inline-block mt-2 text-xs bg-green-100 text-green-600 px-2 py-1 rounded">
                  AUTO APPROVED
                </span>

                <p className="text-xs text-gray-500 mt-1">
                  Instant payout
                </p>
              </div>

              {/* RIGHT */}
              <div className="text-right">
                <p className="text-2xl font-bold text-teal-700">
                  {c.amount}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>



  </section>
);
}