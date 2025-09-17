'use client';
import { usePathname } from "next/navigation";
import Link from "next/link";
import { FaUsers, FaUserPlus, FaMoneyCheckAlt, FaTachometerAlt } from "react-icons/fa";

const items = [
  { path: "/dashboard", tag: "Dashboard", Icon: FaTachometerAlt },
  { path: "/iddirs", tag: "Iddirs", Icon: FaUsers },
  { path: "/members", tag: "Members", Icon: FaUserPlus },
  { path: "/payments", tag: "Payments", Icon: FaMoneyCheckAlt },
];

export default function Sidebar() {
  const pathname = usePathname() || "/";

  return (
    <aside
      className="
        fixed inset-y-0 left-0 w-64 bg-[#202A43] text-white flex flex-col z-50  "
    >
      <div className="flex items-center justify-center h-20">
        <img
          src="/iddirnet-logo.png"
          alt="IddirNet Logo"
          className="h-24 w-44 object-contain mt-4"
        />
      </div>
      <nav className="flex-1 px-4 py-8 space-y-2 mt-6">
        {items.map((item) => {
          const isActive = pathname === item.path;
          const Icon = item.Icon;
          return (
            <Link
              key={item.tag}
              href={item.path}
              className={`flex items-center px-4 py-3 rounded font-semibold transition-colors ${
                isActive ? "bg-orange-400 text-[#202A43]" : "hover:bg-gray-700 text-white"
              }`}
            >
              <Icon className="mr-3 text-lg" />
              {item.tag}
            </Link>
          );
        })}
      </nav>
      <div className="px-4 pb-6 mt-auto">
        <button className="flex items-center justify-center w-full py-2 bg-transparent text-white hover:bg-gray-700 rounded">
          <span className="mr-2">⏻</span> Logout
        </button>
      </div>
    </aside>
  );
}
