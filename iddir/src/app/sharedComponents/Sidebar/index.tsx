import { FaUsers, FaUserPlus, FaMoneyCheckAlt, FaTachometerAlt } from "react-icons/fa";

export default function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 w-64 bg-[#202a43] text-white flex flex-col z-50 overflow-y-auto">
      <div className="flex items-center justify-center h-20 ">
    <div className="flex items-center space-x-3">
  <img
    src="/iddirnet-logo.png"
    alt="IddirNet Logo"
    className="h-24 w-44 object-contain mt-4"
  />
</div>
      </div>
      <nav className="flex-1 px-4 py-8 space-y-2 mt-6">
        <a className="flex items-center px-4 py-3 rounded bg-orange-400 font-semibold" href="#">
          <FaTachometerAlt className="mr-3" /> Dashboard
        </a>
        <a className="flex items-center px-4 py-3 rounded hover:bg-gray-700" href="#">
          <FaUsers className="mr-3" /> Iddirs
        </a>
        <a className="flex items-center px-4 py-3 rounded hover:bg-gray-700" href="#">
          <FaUserPlus className="mr-3" /> Members
        </a>
        <a className="flex items-center px-4 py-3 rounded hover:bg-gray-700" href="#">
          <FaMoneyCheckAlt className="mr-3" /> Payment
        </a>
      </nav>
      <div className="px-4 pb-6 mt-auto">
        <button className="flex items-center justify-center w-full py-2 bg-transparent text-white hover:bg-gray-700 rounded">
          <span className="mr-2">⏻</span> Logout
        </button>
      </div>
    </aside>
  );
}
