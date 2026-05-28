import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

export default function Review() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/review/")
      .then(res => {
        setData(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const approveRecord = (id) => {
    axios.post(`http://127.0.0.1:8000/review/approve/${id}/`)
      .then(() => {
        setData(prev =>
          prev.map(item =>
            item.id === id ? { ...item, status: "APPROVED" } : item
          )
        );
      });
  };

  // 🔄 Loading UI
  if (loading) {
    return (
      <div className="flex justify-center items-center mt-10 text-gray-400">
        ⏳ Loading ESG Data...
      </div>
    );
  }

  // 📭 Empty UI
  if (data.length === 0) {
    return (
      <div className="text-center mt-10 text-gray-500">
        No ESG records found 🚫
      </div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.1 }
        }
      }}
      className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8"
    >
      {data.map(item => (
        <motion.div
          key={item.id}
          variants={{
            hidden: { opacity: 0, y: 40 },
            visible: { opacity: 1, y: 0 }
          }}
          whileHover={{ scale: 1.06 }}
          className="relative bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-2xl text-white overflow-hidden"
        >

          {/* Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 to-blue-500/10 opacity-0 hover:opacity-100 transition"></div>

          {/* Content */}
          <div className="relative z-10">
            
            {/* Title */}
            <h2 className="text-lg font-semibold tracking-wide">
              {item.activity_type}
            </h2>

            {/* Value */}
            <p className="mt-3 text-gray-300 text-sm">
              🌍 Emission:
            </p>
            <p className="text-2xl font-bold text-green-400">
              {item.normalized_value} kgCO₂e
            </p>

            {/* Status */}
            <div className="mt-4">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                item.status === "PENDING"
                  ? "bg-yellow-400/80 text-black"
                  : "bg-green-500/80"
              }`}>
                {item.status === "PENDING" ? "⏳ Pending" : "✅ Approved"}
              </span>
            </div>

            {/* Button */}
            {item.status === "PENDING" && (
              <button
                onClick={() => approveRecord(item.id)}
                className="mt-5 w-full py-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 hover:scale-105 transition transform shadow-lg"
              >
                Approve Record
              </button>
            )}

          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}