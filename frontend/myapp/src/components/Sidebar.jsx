import { Link } from "react-router-dom";
import { FaChartBar, FaLeaf, FaUsers, FaGavel } from "react-icons/fa";

export default function Sidebar() {
  return (
    <div className="h-screen w-64 bg-gray-900 text-white p-5 fixed">
      <h1 className="text-2xl font-bold mb-8">🌱 ESG</h1>

      <ul className="space-y-4">
        <li>
          <Link to="/" className="flex items-center gap-3 hover:text-green-400">
            <FaChartBar /> Dashboard
          </Link>
        </li>

        <li>
          <Link to="/environmental" className="flex items-center gap-3 hover:text-green-400">
            <FaLeaf /> Environmental
          </Link>
        </li>

        <li>
          <Link to="/social" className="flex items-center gap-3 hover:text-green-400">
            <FaUsers /> Social
          </Link>
        </li>

        <li>
          <Link to="/governance" className="flex items-center gap-3 hover:text-green-400">
            <FaGavel /> Governance
          </Link>
        </li>
      </ul>
    </div>
  );
}