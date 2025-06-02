"use client";

import React from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { FaUsers } from "react-icons/fa";
import { FaFilePdf } from "react-icons/fa6";

// Sample data
const revenueData = [
  { month: "Jan", today: 20, overall: -10 },
  { month: "Feb", today: 10, overall: -5 },
  { month: "Mar", today: 15, overall: -7 },
  { month: "Apr", today: 28, overall: -12 },
  { month: "May", today: 18, overall: -8 },
  { month: "Jun", today: 12, overall: -10 },
  { month: "Jul", today: 10, overall: -11 },
];

const totalIncomeData = [
  { month: "Jan", value: 120 },
  { month: "Feb", value: 160 },
  { month: "Mar", value: 200 },
  { month: "Apr", value: 300 },
  { month: "May", value: 240 },
  { month: "Jun", value: 260 },
  { month: "Jul", value: 240 },
];

const dailyJoiningData = [
  { day: "Sat", value: 400 },
  { day: "Sun", value: 600 },
  { day: "Mon", value: 800 },
  { day: "Tue", value: 700 },
  { day: "Wed", value: 600 },
  { day: "Thu", value: 900 },
  { day: "Fri", value: 1200 },
];

const subscriptionData = [
  { day: "Sun", today: 1400, overall: 1000 },
  { day: "Mon", today: 1600, overall: 1300 },
  { day: "Tue", today: 1200, overall: 1500 },
  { day: "Wed", today: 1600, overall: 1200 },
  { day: "Thu", today: 1800, overall: 1700 },
  { day: "Fri", today: 1900, overall: 1600 },
  { day: "Sat", today: 1700, overall: 1400 },
];

export default function Dashboard() {
  return (
    <div className="p-4  text-white min-h-screen space-y-6">
      {/* Top Section */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 bg-[#1e293b] p-4 rounded-xl shadow-md">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Total Revenue</h2>
            <span className="text-cyan-400">$450.6k</span>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="today"
                fill="#6366f1"
                barSize={12}
                radius={[8, 8, 8, 8]}
              />
              <Bar
                dataKey="overall"
                fill="#06b6d4"
                barSize={12}
                radius={[8, 8, 8, 8]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-col gap-4 w-full lg:w-[467px] text-[26px]">
          <div className="bg-[#1e293b] p-6 text-center rounded-xl shadow-md flex-1">
            <div className="flex justify-center gap-3">
              {" "}
              <p>Total Users</p>
              <FaUsers className=" my-2" />
            </div>
            <h2 className="text-3xl font-semibold">506</h2>
          </div>
          <div className="bg-[#032346] p-6 text-center rounded-xl shadow-md flex-1">
            <p>Total Revenue</p>
            <h2 className="text-3xl font-bold ">$450.6k</h2>
          </div>
        </div>
      </div>

      {/* Middle Section */}
      <div className="flex flex-col xl:flex-row gap-4">
        <div className="flex-1 bg-[#1e293b] p-4 rounded-xl shadow-md">
          <div className="flex justify-between mb-4">
            <p>Total Income</p>
            <span className="text-green-400">$459.10k ▲42.9%</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={totalIncomeData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#6366f1"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="max-w-[285px] w-full  sm:w-auto bg-[#1e293b] p-6 text-center rounded-xl shadow-md">
          <p>New Users Ratio</p>
          <PieChart width={250} height={200}>
            <Pie
              data={[
                { name: "Growth", value: 78 },
                { name: "Other", value: 22 },
              ]}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={70}
              fill="#8884d8"
              dataKey="value"
            >
              <Cell key="growth" fill="#6366f1" />
              <Cell key="other" fill="#334155" />
            </Pie>
          </PieChart>
          <h2 className="text-xl font-bold mt-2">78% Growth</h2>
        </div>

        <div className="flex-1 max-w-[350px] w-full  bg-[#1e293b] p-4 rounded-xl shadow-md">
          <p>Daily Joining</p>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={dailyJoiningData}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#06b6d4"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
          <p className="mt-2 text-sm text-gray-400">
            30% better compared to last week
          </p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 bg-[#1e293b] py-6 rounded-xl shadow-md px-10">
          <h2 className="text-[18px] font-semibold">Activity Timeline</h2>
          <p className="mt-5 text-[15px]">12 Invoices have been paid</p>
          <p className="text-[15px] text-gray-400 mt-3">
            Invoices have been paid to the company
          </p>
          <div className=" text-gray-500 bg-white w-fit px-4 py-2 mt-2 rounded flex items-center gap-2">
            <FaFilePdf className="text-red-500" />
            invoices.pdf
          </div>
          <p className="text-xs text-right text-gray-500 mt-1">12 min ago</p>
        </div>

        <div className="w-full md:w-[285px] bg-[#1e293b] p-4 rounded-xl shadow-md">
          <p>Revenue</p>
          <h2 className="text-2xl  mb-2">425k</h2>
          <ResponsiveContainer width="100%" height={150}>
            <BarChart
              data={[
                { day: "M", value: 10 },
                { day: "T", value: 12 },
                { day: "W", value: 15 },
                { day: "T", value: 20 },
                { day: "F", value: 25 },
              ]}
            >
              <XAxis dataKey="day" />
              <YAxis />
              <Bar dataKey="value" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="flex-1 max-w-[350px] bg-[#1e293b] p-4 rounded-xl shadow-md">
          <p>Total Subscriptions</p>
          <h2 className="text-2xl font-bold">276k</h2>
          <ResponsiveContainer width="100%" height={150}>
            <BarChart data={subscriptionData}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="today" fill="#06b6d4" />
              <Bar dataKey="overall" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
