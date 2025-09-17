'use client';

import { Bar } from "react-chartjs-2";
import { Chart, BarElement, CategoryScale, LinearScale } from "chart.js";
import { FaUsers, FaUser, FaDollarSign } from 'react-icons/fa';

import useFetchIddirs from "../hooks/useFetchIddirs";
import useFetchUsers from "../hooks/useFetchUsers";
import useFetchPayments from "../hooks/useFetchPayments";
import useFetchMembership from "../hooks/useFetchMembership"

Chart.register(BarElement, CategoryScale, LinearScale);

export default function Dashboard() {
  const { iddirs, loading: loadingIddirs } = useFetchIddirs();
  const { users, loading: loadingUsers } = useFetchUsers();
  const { payments, loading: loadingPayments } = useFetchPayments();
  const { memberships, loading: loadingMemberships } = useFetchMembership();

  const totalIddirs = iddirs.length;
  const totalUsers = users.length;
  const totalContributions = payments.reduce((acc, p) => {
    const num = parseFloat((p.amount || "0").replace(/[^0-9.]/g, ""));
    return acc + (isNaN(num) ? 0 : num);
  }, 0);


  // Map member counts for each iddir for chart data
const memberCounts = Array.isArray(iddirs)
  ? iddirs.map(iddir => memberCountByIddir[iddir.iddir_id] || 0)
  : [];



  // Build a mapping of iddir_id to number of members from memberships
  const memberCountByIddir = memberships.reduce<Record<number, number>>((acc, m) => {
    acc[m.iddir] = (acc[m.iddir] || 0) + 1;
    return acc;
  }, {});

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-[#202a43]">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white shadow-md p-6 rounded flex flex-col items-center w-[320px] mx-auto">
          <div className="text-3xl mb-3 text-gray-400"><FaUsers /></div>
          <div className="text-gray-400 text-lg">Total Iddirs</div>
          <div className="text-2xl font-bold">{loadingIddirs ? 'Loading...' : totalIddirs}</div>
        </div>
        <div className="bg-white shadow-md p-6 rounded flex flex-col items-center w-[320px] mx-auto">
          <div className="text-3xl mb-3 text-gray-400"><FaUser /></div>
          <div className="text-gray-400 text-lg">Total Users</div>
          <div className="text-2xl font-bold">{loadingUsers ? 'Loading...' : totalUsers}</div>
        </div>
        <div className="bg-white shadow-md p-6 rounded flex flex-col items-center w-[320px] mx-auto">
          <div className="text-3xl mb-3 text-gray-400"><FaDollarSign /></div>
          <div className="text-gray-400 text-lg">Monthly Contributions</div>
          <div className="text-2xl font-bold">{loadingPayments ? 'Loading...' : `$${totalContributions.toLocaleString()}`}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <div className="bg-white shadow-md p-6 rounded">
          <h2 className="font-semibold mb-4 text-lg">Iddir Membership Overview</h2>
          {(loadingIddirs || loadingMemberships) ? (
            <div>Loading chart...</div>
          ) : (
            <Bar
              data={{
                labels: iddirs.map(x => x.iddir_name),
                datasets: [
                  {
                    label: "Number of members",
                    data: memberCounts,
                    backgroundColor: ["#d1d5db", "#4b5563", "#6b7280", "#1f2937"],
                    borderRadius: 4
                  }
                ]
              }}
              options={{
                responsive: true,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } }
              }}
            />
          )}
        </div>

        <div className="bg-white shadow-md p-6 rounded">
          <h2 className="font-semibold mb-4 text-lg">Recent Transactions</h2>
          <div className="text-sm text-gray-400 mb-2">A log of recent payments and contributions.</div>
          {loadingPayments ? (
            <div>Loading transactions...</div>
          ) : (
            <table className="w-full text-left">
              <thead>
                <tr>
                  <th className="py-1 font-semibold">Member</th>
                  <th className="py-1 font-semibold">Iddir</th>
                  <th className="py-1 font-semibold">Amount</th>
                </tr>
              </thead>
              <tbody>
                {payments.slice(0, 10).map((tr, i) => (
                  <tr key={i}>
                    <td className="py-2">{tr.member}</td>
                    <td className="py-2">{tr.iddir}</td>
                    <td className="py-2">{tr.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
