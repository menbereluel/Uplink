'use client';

import { Bar } from "react-chartjs-2";
import { Chart, BarElement, CategoryScale, LinearScale } from "chart.js";
import { FaUsers, FaUser, FaDollarSign } from 'react-icons/fa';

Chart.register(BarElement, CategoryScale, LinearScale);

const iddirData = [
  { name: "Hello Iddir", members: 150 },
  { name: "Bela Iddir", members: 280 },
  { name: "Lula Iddir", members: 210 },
  { name: "Kelem Iddir", members: 320 },
  { name: "Tena Iddir", members: 180 },
  { name: "Hibret Iddir", members: 275 },
  { name: "Unity Iddir", members: 340 },
  { name: "Peace Iddir", members: 225 },
  { name: "Hope Iddir", members: 190 },
  { name: "Family Iddir", members: 300 }
];

const cards = [
  { label: "Total Iddirs", value: "1000", icon: <FaUsers /> },
  { label: "Total Users", value: "20,000", icon: <FaUser /> },
  { label: "Monthly Contributions", value: "$20,000", icon: <FaDollarSign /> }
];

const transactions = [
  { member: "Abebe Debebe", iddir: "Hello", amount: "$300,456" },
  { member: "Milew Bachew", iddir: "Family", amount: "$150,000" },
  { member: "Hana Bereket", iddir: "Hope", amount: "$400,200" },
  { member: "Zelalem Andu", iddir: "Hadnet", amount: "$50,000" },
  { member: "Sara Tesfaye", iddir: "Selam", amount: "$200,000" },
  { member: "Dagmawit Fikre", iddir: "Tesfa", amount: "$320,100" },
  { member: "Yonas Mekonnen", iddir: "Smret", amount: "$250,000" },
  { member: "Meron Gebremedhin", iddir: "Hbret", amount: "$60,000" },
  { member: "Eyob Alemu", iddir: "Andnet", amount: "$180,000" },
  { member: "Selamawit Tadesse", iddir: "Mekelle", amount: "$278,900" }
];

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-[#202a43]">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {cards.map((card, i) => (
          <div key={i} className="bg-white shadow-md p-6 rounded flex flex-col items-center w-[320px] mx-auto">
            <div className="text-3xl mb-3 text-gray-400">{card.icon}</div>
            <div className="text-gray-400 text-lg">{card.label}</div>
            <div className="text-2xl font-bold">{card.value}</div>
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <div className="bg-white shadow-md p-6 rounded">
          <h2 className="font-semibold mb-4 text-lg">Iddir Memebership Overview</h2>
          <Bar
            data={{
              labels: iddirData.map(x => x.name),
              datasets: [{
                label: "No. of members paid",
                data: iddirData.map(x => x.members),
                backgroundColor: ["#d1d5db", "#4b5563", "#6b7280", "#1f2937"],
                borderRadius: 4
              }]
            }}
            options={{
              responsive: true,
              plugins: { legend: { display: false } },
              scales: { y: { beginAtZero: true, ticks: { stepSize: 100 } } }
            }}
            height={220}
          />
        </div>
        <div className="bg-white shadow-md p-6 rounded">
          <h2 className="font-semibold mb-4 text-lg">Recent Transactions</h2>
          <div className="text-sm text-gray-400 mb-2">A log of recent payments and contributions.</div>
          <table className="w-full text-left">
            <thead>
              <tr>
                <th className="py-1 font-semibold">Member</th>
                <th className="py-1 font-semibold">Iddir Name</th>
                <th className="py-1 font-semibold">Amount</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tr, i) => (
                <tr key={i} >
                  <td className="py-2">{tr.member}</td>
                  <td className="py-2">{tr.iddir}</td>
                  <td className="py-2">{tr.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
