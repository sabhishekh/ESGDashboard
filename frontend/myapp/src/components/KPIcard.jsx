import { motion } from "framer-motion";

export default function KPIcard({ title, value }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-xl hover:shadow-green-500/20 transition"
    >
      <h3 className="text-gray-400 text-sm">{title}</h3>
      <p className="text-3xl font-bold text-green-400">{value}</p>
    </motion.div>
  );
}