import { Link } from "react-router-dom";

export default function Home() {
  const features = [
    {
      title: "Instant Claim Payouts",
      desc: "No manual claims — automatic payouts triggered by real-time events like rain or heat.",
      img: "https://img.icons8.com/color/96/000000/money-bag.png",
    },
    {
      title: "AI-Based Risk Pricing",
      desc: "Dynamic premium calculation based on location, weather patterns, and risk factors.",
      img: "https://img.icons8.com/color/96/000000/artificial-intelligence.png",
    },
    {
      title: "Weekly Flexible Plans",
      desc: "Affordable subscription model designed for gig workers' weekly income cycle.",
      img: "https://img.icons8.com/color/96/000000/calendar--v1.png",
    },
    {
      title: "Real-Time Monitoring",
      desc: "Tracks weather, AQI, and platform activity continuously to detect disruptions.",
      img: "https://img.icons8.com/color/96/000000/monitor.png",
    },
    {
      title: "Smart Fraud Detection",
      desc: "AI verifies user activity and prevents fake claims using location and behavior data.",
      img: "https://img.icons8.com/color/96/000000/security-checked.png",
    },
    {
      title: "Multi-Trigger Coverage",
      desc: "Get higher payouts when multiple disruptions like rain + low demand occur together.",
      img: "https://img.icons8.com/color/96/000000/alarm.png",
    },
  ];

  const coveredEvents = [
    { name: "Heavy Rain", icon: "🌧️" },
    { name: "Extreme Heat", icon: "🔥" },
    { name: "Low Order Demand", icon: "📉" },
    { name: "High Pollution", icon: "🌫️" },
  ];

  const steps = [
    "Register on the platform",
    "Select your weekly insurance plan",
    "System monitors environmental conditions",
    "If disruption occurs → claim is triggered automatically",
    "Payout is credited instantly",
  ];

  return (
    <section className="relative min-h-screen bg-cyan-50 py-16 px-4 md:px-12">

      {/* TITLE */}
      <h1 className="text-3xl md:text-5xl font-bold text-center text-teal-700">
        About AI Parametric Insurance Platform
      </h1>
      <p className="mt-4 text-center text-teal-800 max-w-2xl mx-auto text-sm md:text-base">
        A smart insurance solution designed to protect gig workers from income loss caused by real-world disruptions like weather, pollution, and platform downtime.
      </p>

      {/* FEATURES GRID */}
      <div className="relative max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mt-16">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-cyan-200 opacity-30 blur-3xl -z-10"></div>

        {features.map((feature, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl p-6 shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer text-center"
          >
            <div className="w-16 h-16 flex items-center justify-center mb-4 mx-auto">
              <img src={feature.img} alt={feature.title} className="w-12 h-12"/>
            </div>
            <h3 className="font-semibold text-teal-700 mb-2">{feature.title}</h3>
            <p className="text-teal-800 text-sm">{feature.desc}</p>
          </div>
        ))}
      </div>

   

      {/* COVERED EVENTS */}
      <div className="max-w-4xl mx-auto mb-16 mt-24">
        <h2 className="text-4xl md:text-5xl font-bold text-teal-700 mb-8 text-center">Covered Events</h2>
        <div className="grid md:grid-cols-2 gap-6 text-teal-800 text-lg md:text-xl">
          {coveredEvents.map((event, idx) => (
            <div key={idx} className="flex items-center gap-6 bg-white p-6 md:p-8 rounded-xl shadow hover:shadow-xl transition-shadow duration-300">
              <span className="text-4xl md:text-5xl">{event.icon}</span>
              <span className="font-medium md:text-lg">{event.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div className="max-w-6xl mx-auto mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-teal-700 mb-8 text-center">How It Works</h2>
        <div className="grid md:grid-cols-5 gap-6">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="bg-white p-6 md:p-8 rounded-xl shadow text-center hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="w-12 h-12 md:w-14 md:h-14 mx-auto mb-4 rounded-full bg-teal-100 text-teal-700 font-bold flex items-center justify-center text-lg md:text-xl">
                {idx + 1}
              </div>
              <p className="text-teal-800 text-sm md:text-base">{step}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FONT */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&display=swap');
        * { font-family: 'Poppins', sans-serif; }
      `}</style>
    </section>
  );
}