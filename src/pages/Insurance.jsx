import { useNavigate } from "react-router-dom";
import { useState } from "react";
export default function Insurance() {
  const navigate = useNavigate();
const [city, setCity] = useState("");
const [price, setPrice] = useState(null);
const [risk, setRisk] = useState("");
const [showModal, setShowModal] = useState(false);
  const plans = [
    {
      cityType: "Basic Plan",
      risk: "Low-risk / small earnings areas",
      price: "₹10 / week",
      features: ["Basic disruption coverage", "Standard payout"],
    },
    {
      cityType: "Standard Plan",
      risk: "Moderate risk areas",
      price: "₹20 / week",
      features: ["Covers moderate disruptions", "Higher payout benefits", "Priority claim processing"],
      highlight: true,
    },
    {
      cityType: "Premium Plan",
      risk: "High-risk / heavy disruption areas",
      price: "₹30 / week",
      features: ["Covers all disruptions", "Highest payout benefits", "Instant claim processing"],
    },
  ];

 const handleChoosePlan = (plan) => {
  // --- Save to history ---
  const history = JSON.parse(localStorage.getItem("history")) || [];
  const newEntry = {
    planName: plan.cityType,
    risk: plan.risk,
    price: plan.price,
    date: new Date().toLocaleDateString(),
    status: "Paid",
  };
  history.push(newEntry);
  localStorage.setItem("history", JSON.stringify(history));

  // --- Save to recent claims (notifications) ---
  const recentClaims = JSON.parse(localStorage.getItem("recentClaims")) || [];
  recentClaims.unshift({
    event: "🌧️ Heavy Rain", // You can later make this dynamic
    amount: plan.price,
    date: new Date().toLocaleDateString(),
  });
  localStorage.setItem("recentClaims", JSON.stringify(recentClaims));

  // Confirmation alert
  alert(`✅ ${plan.cityType} added to your history!`);

  // Navigate to History page
  navigate("/history");
};

const handleCheckPrice = () => {
  if (!city.trim()) {
    alert("Please enter a city");
    return;
  }

  const metroCities = ["hyderabad", "mumbai", "delhi", "bangalore", "chennai"];

  if (metroCities.includes(city.toLowerCase())) {
    setPrice(20);
    setRisk("High Risk");
  } else {
    setPrice(10);
    setRisk("Low Risk");
  }

  setShowModal(true); // 👉 THIS WAS MISSING IN MANY CASES
};
  return (
    
    <section className="min-h-screen bg-teal-50 py-16 px-4 md:px-12">

      {/* HERO */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-teal-700 mb-4">
          Choose Your Insurance Plan
        </h1>
        <p className="text-teal-800 text-sm md:text-base max-w-2xl mx-auto">
          Protect your weekly earnings from unexpected disruptions with AI-powered insurance.
        </p>
      </div>
    <div className="max-w-md mx-auto mb-12 bg-white rounded-2xl shadow-lg p-8 text-center">
  <h2 className="text-3xl font-bold text-teal-700 mb-2">
    🤖 Get Your AI Insurance Quote
  </h2>
  <p className="text-gray-500 mb-6">
    Enter your city to calculate your weekly premium and risk level
  </p>

  <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden mb-4">
    <span className="px-3 text-gray-400">
      📍
    </span>
    <input
      type="text"
      placeholder="Enter your city "
      className="w-full p-3 outline-none"
      value={city}
      onChange={(e) => setCity(e.target.value)}
    />
  </div>

  <button
    onClick={handleCheckPrice}
    className="w-full bg-teal-600 text-white py-3 rounded-lg font-semibold hover:bg-teal-700 transition"
  >
    Get AI Quote
  </button>
</div>


      {/* PLAN CARDS */}
      <div className="grid md:grid-cols-3 gap-6 mb-16 max-w-6xl mx-auto">
        {plans.map((plan, idx) => (
          <div
            key={idx}
            className={`relative bg-white p-6 md:p-8 rounded-xl shadow-lg border ${
              plan.highlight ? "border-teal-600 scale-105" : "border-gray-200"
            } hover:scale-105 transition-transform duration-300`}
          >
            {plan.highlight && (
              <div className="absolute top-0 right-0 bg-teal-600 text-white px-2 py-1 rounded-bl-lg font-semibold text-sm">
                Popular
              </div>
            )}
            <h2 className="text-xl md:text-2xl font-bold text-teal-700">{plan.cityType}</h2>
            <p className="text-teal-800 mt-1">{plan.risk}</p>
            <h3 className="text-2xl md:text-3xl font-extrabold mt-4 text-gray-800">{plan.price}</h3>

            <ul className="mt-4 md:mt-6 space-y-1 text-gray-600 text-sm md:text-base">
              {plan.features.map((feat, i) => (
                <li key={i}>• {feat}</li>
              ))}
            </ul>

            <button
              onClick={() => handleChoosePlan(plan)}
              className="mt-6 w-full bg-teal-600 text-white py-2 md:py-3 rounded-xl font-medium hover:bg-teal-700 transition-colors duration-300"
            >
              Choose Plan
            </button>
          </div>
        ))}
      </div>
      

      {/* FONT */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&display=swap');
        * { font-family: 'Poppins', sans-serif; }
      `}</style>
      {showModal && (
  <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
    
    <div className="bg-white p-6 rounded-xl shadow-xl w-[320px] text-center">
      
      <h2 className="text-xl font-bold mb-3 text-teal-700">
        Your AI Insurance Quote
      </h2>

      <p className="text-gray-600">
        City: <strong>{city}</strong>
      </p>

      <p className={`mt-2 font-semibold ${risk === "High Risk" ? "text-red-500" : "text-green-500"}`}>
        {risk}
      </p>

      <p className="mt-3 text-2xl font-bold">
        ₹{price} / week
      </p>

      <button
        className="mt-4 bg-teal-600 text-white px-4 py-2 rounded-lg"
        onClick={() => setShowModal(false)}
      >
        Close
      </button>

    </div>
  </div>
)}
    </section>
  );
}