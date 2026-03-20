import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const isLogged = localStorage.getItem("loggedIn");
    setLoggedIn(isLogged === "true");
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    setLoggedIn(false);
    navigate("/");
  };

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="min-h-screen relative overflow-hidden bg-gradient-to-br from-teal-100 via-cyan-50 to-cyan-100 flex flex-col">

        {/* 🌧️ RAIN BACKGROUND */}
        <div className="absolute inset-0 rain z-0"></div>

        {/* 🌫️ FLOATING PARTICLES */}
        <div className="absolute inset-0 particles z-0"></div>

        {/* ✨ GLOW BLOBS */}
        <div className="blob top-[-100px] left-[-100px]"></div>
        <div className="blob2 bottom-[-80px] right-[-80px]"></div>

        {/* ================= HEADER ================= */}
        <header className="relative z-10 flex items-center justify-between px-6 md:px-16 py-5 bg-white/70 backdrop-blur-md shadow-md rounded-b-2xl">
          <h2 className="text-2xl font-bold text-teal-700 tracking-tight">GAPSY</h2>

          {/* NAVIGATION */}
     {/* NAVIGATION */}
{loggedIn && (
  <nav
    className={`max-md:absolute max-md:top-0 max-md:left-0 max-md:h-full max-md:bg-white flex flex-col md:flex-row items-center justify-center gap-8 text-gray-700 transition-all duration-300 ${
      menuOpen ? "max-md:w-full" : "max-md:w-0 overflow-hidden"
    }`}
  >
    <Link 
      to="/home" 
      className="text-lg md:text-xl font-semibold hover:text-teal-700 transition-colors"
    >
      Home
    </Link>

    <Link 
      to="/insurance" 
      className="text-lg md:text-xl font-semibold hover:text-teal-700 transition-colors"
    >
      Insurance
    </Link>

    <Link 
      to="/history" 
      className="text-lg md:text-xl font-semibold hover:text-teal-700 transition-colors"
    >
      History
    </Link>

    <button 
      onClick={() => setMenuOpen(false)} 
      className="md:hidden text-2xl"
    >
      ✕
    </button>
  </nav>
)}

          {/* AUTH BUTTONS */}
          <div className="hidden md:flex space-x-4">
            {!loggedIn ? (
              <>
                <Link className="px-5 py-2 rounded-full bg-teal-100 hover:bg-teal-200 transition" to="/login">Login</Link>
                <Link className="px-5 py-2 rounded-full bg-teal-600 text-white hover:bg-teal-700 transition" to="/register">Sign up</Link>
              </>
            ) : (
              <button onClick={handleLogout} className="px-5 py-2 rounded-full bg-red-500 hover:bg-red-600 text-white transition">
                Logout
              </button>
            )}
          </div>

          {/* MOBILE MENU BUTTON */}
          {loggedIn && (
            <button onClick={() => setMenuOpen(true)} className="md:hidden text-2xl">☰</button>
          )}
        </header>

        {/* ================= HERO CONTENT ================= */}
        <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 md:px-0">
          <h1 className="text-3xl md:text-6xl font-extrabold text-gray-900 leading-snug md:leading-tight">
            AI Parametric <br />
            <span className="text-teal-700">Insurance Platform</span>
          </h1>
          <p className="mt-6 md:mt-8 text-gray-700 max-w-xl text-base md:text-lg">
            Real-time protection against rain, heat, pollution & disruptions. Ensure your weekly earnings are never affected by unpredictable events.
          </p>

          {/* GET STARTED BUTTON ONLY */}
          {!loggedIn && (
            <div className="mt-8">
              <Link
                to="/register"
                className="px-8 py-3 rounded-full bg-white border border-teal-600 text-teal-600 font-semibold hover:bg-teal-50 transition"
              >
                Get Started
              </Link>
            </div>
          )}
        </main>
      </section>

      {/* ================= RAIN + BLOBS CSS ================= */}
      <style>{`
        /* 🌧️ Rain Effect */
        .rain::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image: linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px);
          background-size: 2px 20px;
          animation: rain 0.5s linear infinite;
          opacity: 0.2;
        }
        @keyframes rain { from { transform: translateY(0); } to { transform: translateY(20px); } }

        /* ✨ Glow Blobs */
        .blob, .blob2 {
          position: absolute;
          width: 300px;
          height: 300px;
          filter: blur(140px);
          opacity: 0.25;
          border-radius: 50%;
          animation: float 8s ease-in-out infinite;
          z-index: 0;
        }
        .blob { background: linear-gradient(135deg, #14B8A6, #0F766E); top: -100px; left: -100px; }
        .blob2 { background: linear-gradient(135deg, #0F766E, #14B8A6); bottom: -80px; right: -80px; animation-delay: 2s; }
        @keyframes float { 0%,100% { transform: translate(0,0); } 50% { transform: translate(40px,-40px); } }

        /* FONT IMPORT */
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
        * { font-family: 'Poppins', sans-serif; }
      `}</style>
    </>
  );
}