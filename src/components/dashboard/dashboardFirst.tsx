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
import { PiDotsThreeOutlineVerticalFill } from "react-icons/pi";

// Sample data
const revenueData = [
  { month: "Jan", today: 20, overall: -10 },
  { month: "Feb", today: 10, overall: -5 },
  { month: "Mar", today: 15, overall: -7 },
  { month: "Apr", today: 28, overall: -12 },
  { month: "May", today: 18, overall: -8 },
  { month: "Jun", today: 12, overall: -10 },
  { month: "Jul", today: 10, overall: -11 },
  { month: "July", today: 20, overall: -21 },
  { month: "Aug", today: 15, overall: -11 },
  { month: "Sep", today: 10, overall: -15 },
  { month: "Oct", today: 15, overall: -11 },
  { month: "Nov", today: 10, overall: -7 },
  { month: "Dec", today: 15, overall: -15 },
];

const totalIncomeData = [
  { month: "Jan", value: 120 },
  { month: "Feb", value: 150 },
  { month: "Mar", value: 200 },
  { month: "Apr", value: 300 },
  { month: "May", value: 240 },
  { month: "Jun", value: 260 },
];

const dailyJoiningData = [
  { day: "Sat", value: 200 },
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
];

export default function Dashboard() {
  return (
    <div className="p-4  text-white min-h-screen space-y-6">
      {/* Top Section */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 bg-[#151838] p-4 rounded-xl shadow-md">
          <div className="flex justify-between items-center mb-4 ml-10 gap-10">
            <div className="flex justify-between items-center mb-4  gap-10">
              <h2 className="text-lg ">Total Revenue</h2>
              <span className="text-[#05AED6]">$450.6k</span>
            </div>
            <select
              name=""
              id=""
              className="bg-[#4D5068] px-2 py-[2px] rounded-[8px] mr-10"
            >
              <option value="">2025</option>
              <option value="">2024</option>
              <option value="">2023</option>
              <option value="">2022</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData}>
              <XAxis
                dataKey="month"
                tick={{
                  fill: "#ffffff",
                  dy: 15,
                }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "#ffffff" }}
                axisLine={false}
                tickLine={false}
              />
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
          <div className="flex  items-center mb-4 ml-10 gap-10">
            <h2 className="text-[12px] text-[#05AED6] mx-auto mt-3">
              Monthly Chart
            </h2>
          </div>
        </div>

        <div className="flex flex-col gap-4 w-full lg:w-[467px] text-[26px]">
          <div className="bg-[#151838] p-6 text-center rounded-xl shadow-md flex-1">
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
      <div className="flex flex-col xl:flex-row gap-4 ">
        <div className="flex-1 bg-[#151838] py-6 rounded-xl shadow-md px-10 w-full ">
          <div className="flex justify-between mb-4">
            <p>Total Income</p>
            <span className="text-green-400">$459.10k ▲42.9%</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={totalIncomeData}>
              <XAxis
                dataKey="month"
                tick={{ fill: "#ffffff" }}
                axisLine={false}
              />
              {/* <YAxis tick={{ fill: "#ffffff" }} /> */} <Tooltip />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#6366f1"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className=" flex sm:flex-row flex-col gap-4">
          <div className="w-full xl:w-[285px] bg-[#151838] p-4 rounded-xl shadow-md">
            <p>New Users Ratio</p>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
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
            </ResponsiveContainer>
            <h2 className="text-xl font-bold mt-2 text-center">78% Growth</h2>
          </div>

          <div className="xl:w-[350px] w-full bg-[#151838] p-2 rounded-xl shadow-md">
            <p>Daily Joining</p>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={dailyJoiningData}>
                <XAxis
                  dataKey="day"
                  tick={{
                    fill: "#ffffff",
                  }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#06b6d4"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="flex items-center gap-3 justify-center mt-2">
              <h2 className="text-[20px] font-bold"> 30% </h2>
              <p className="text-[12px] ">
                performance is 30% <br />
                better compare to last Week
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col xl:flex-row gap-4">
        <div className="flex-1 bg-[#151838] py-6 rounded-xl shadow-md px-10 w-full ">
          <div className="flex items-center justify-between">
            <h2 className="text-[18px] font-semibold">Activity Timeline</h2>
            <PiDotsThreeOutlineVerticalFill className="w-6 h-6 cursor-pointer" />
          </div>
          <div className="flex gap-1 items-center mt-2">
            <div className="h-[150px] bg-[#737688] w-[2px] "></div>
            <div className="flex gap-5">
              <div className="bg-white w-[20px] h-[20px] flex justify-center items-center rounded-full">
                <div className="w-[12px] h-[12px] rounded-full bg-blue-500"></div>
              </div>{" "}
              <div className="">
                {" "}
                <p className=" text-[15px]">12 Invoices have been paid</p>
                <p className="text-[15px] text-gray-400 mt-3">
                  Invoices have been paid to the company
                </p>
                <div className="cursor-pointer text-gray-500 bg-white w-fit px-4 py-2 mt-2 rounded flex items-center gap-2">
                  <FaFilePdf className="text-red-500" />
                  invoices.pdf
                </div>
                <p className="text-xs text-right  mt-1">12 min ago</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex sm:flex-row flex-col gap-4">
          {" "}
          <div className="w-full xl:w-[285px] bg-[#151838] p-4 rounded-xl shadow-md">
            <p>Revenue</p>
            <h2 className="text-2xl font-bold  mb-2">425k</h2>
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
                <XAxis
                  dataKey="day"
                  tick={{
                    fill: "#ffffff",
                    dy: 15,
                  }}
                  axisLine={false}
                  tickLine={false}
                />
                {/* <YAxis /> */}
                <Bar dataKey="value" fill="#6366f1" radius={[10, 10, 10, 10]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="xl:w-[350px] w-full  bg-[#151838] p-2 rounded-xl shadow-md">
            <div className="flex flex-col items-end text-start">
              {" "}
              <p className="">Total Subscriptions</p>
              <h2 className="text-2xl font-bold mr-19">276k</h2>
            </div>
            <ResponsiveContainer width="100%" height={150}>
              <BarChart data={subscriptionData}>
                <XAxis
                  dataKey="day"
                  tick={{
                    fill: "#ffffff",
                    dy: 15, // pushes the text down like margin-top
                  }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#ffffff" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip />
                <Bar
                  dataKey="today"
                  fill="#06b6d4"
                  barSize={10}
                  radius={[10, 10, 10, 10]}
                />
                <Bar
                  dataKey="overall"
                  fill="#10b981"
                  barSize={10}
                  radius={[10, 10, 10, 10]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
