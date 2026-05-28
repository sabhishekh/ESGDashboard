import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";

// Pages
const Environmental = () => <h1 className="text-white p-10">Environmental Page</h1>;
const Social = () => <h1 className="text-white p-10">Social Page</h1>;
const Governance = () => <h1 className="text-white p-10">Governance Page</h1>;

function App() {
  return (
    <Router>
      <div className="relative min-h-screen bg-black overflow-hidden">

        {/* 🌌 Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-950"></div>

        {/* 🌟 Glow Effects */}
        <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-green-500 opacity-20 blur-3xl rounded-full animate-pulse"></div>
        
        <div className="absolute bottom-[-100px] right-[-100px] w-[400px] h-[400px] bg-blue-500 opacity-20 blur-3xl rounded-full animate-pulse"></div>

        {/* 🧊 Glass Overlay */}
        <div className="absolute inset-0 backdrop-blur-[80px]"></div>

        {/* 📦 Content */}
        <div className="relative z-10">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/environmental" element={<Environmental />} />
            <Route path="/social" element={<Social />} />
            <Route path="/governance" element={<Governance />} />
          </Routes>
        </div>

      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-green-900 via-black to-blue-900 bg-[length:200%_200%] animate-[gradientMove_10s_ease_infinite]"></div>
    </Router>
  );
}

export default App;