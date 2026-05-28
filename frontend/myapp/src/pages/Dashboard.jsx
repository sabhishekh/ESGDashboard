import Sidebar from "../components/Sidebar";
import KPIcard from "../components/KPIcard";
import Review from "../components/Review";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function Dashboard() {

  const data = [
    { name: "Fuel", normalized_value: 120 },
    { name: "Electricity", normalized_value: 200 },
    { name: "Travel", normalized_value: 150 },
  ];

  return (
    <div className="flex min-h-screen bg-black relative overflow-hidden">

      {/* 🌌 Background Glow Effects */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-green-500 opacity-20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 opacity-20 blur-3xl rounded-full"></div>

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="ml-64 p-8 w-full text-white relative z-10">

        {/* Header */}
        <h1 className="text-4xl font-bold mb-8 tracking-wide">
          🌱 ESG Dashboard
        </h1>

        {/* KPI Section */}
        <div className="grid md:grid-cols-3 gap-6">
          <KPIcard title="Total Emissions" value="470 kgCO₂e" />
          <KPIcard title="Approved Records" value="24" />
          <KPIcard title="Pending Records" value="6" />
        </div>

        {/* Chart Section */}
        <div className="mt-10 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-2xl">
          
          <h2 className="mb-4 text-lg text-gray-300">
            📊 Emission Overview
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <XAxis dataKey="name" stroke="#aaa"/>
              <YAxis stroke="#aaa"/>
              <Tooltip 
                contentStyle={{ backgroundColor: "#111", border: "none" }}
              />
              <Bar 
                dataKey="normalized_value" 
                fill="#22c55e"
                radius={[10, 10, 0, 0]} 
              />
            </BarChart>
          </ResponsiveContainer>

        </div>

        {/* Review Section */}
        <div className="mt-10">
          <Review />
        </div>

      </div>
    </div>
  );
}