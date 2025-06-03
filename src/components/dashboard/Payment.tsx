"use client";

import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
  ResponsiveContainer,
} from "recharts";
import CustomTable from "../shared/table";
import { IoMdArrowRoundBack } from "react-icons/io";
import { Modal } from "antd";
import { useRouter } from "next/navigation";
import "../../app/style/table.css";

// Chart Data
const barData = [
  { month: "Jan", today: 20, overall: -10 },
  { month: "Feb", today: 10, overall: -5 },
  { month: "Mar", today: 15, overall: -7 },
  { month: "Apr", today: 28, overall: -12 },
  { month: "May", today: 18, overall: -8 },
  { month: "Jun", today: 12, overall: -10 },
  { month: "Jul", today: 10, overall: -11 },
];

const lineData = [
  { day: "Sat", value: 300 },
  { day: "Sun", value: 450 },
  { day: "Mon", value: 400 },
  { day: "Tue", value: 500 },
  { day: "Wed", value: 420 },
  { day: "Thu", value: 480 },
  { day: "Fri", value: 530 },
];

const initialData = [
  {
    key: "1",
    id: "TX458",
    name: "James",
    amount: "$999",
    status: "Successful",
    date: "May 13, 2022",
  },
  {
    key: "2",
    id: "TX459",
    name: "Olivia",
    amount: "$1,299",
    status: "Successful",
    date: "May 14, 2022",
  },
  {
    key: "3",
    id: "TX460",
    name: "Liam",
    amount: "$899",
    status: "Successful",
    date: "May 15, 2022",
  },
];

export default function Payment() {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState<any>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleView = (record: any) => {
    setSelectedRow(record);
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setSelectedRow(null);
    setShowDeleteConfirm(false);
  };

  const handleDelete = () => {
    console.log("Deleted record:", selectedRow);
    setShowDeleteConfirm(false);
    setIsModalOpen(false);
    setSelectedRow(null);
  };

  const columns = [
    { title: "Payment ID", dataIndex: "id", key: "id" },
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Amount", dataIndex: "amount", key: "amount" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (text: string) => (
        <span className="text-green-400 font-medium">🟢 {text}</span>
      ),
    },
    { title: "Date", dataIndex: "date", key: "date" },
    {
      title: "Action",
      key: "action",
      render: (_: any, record: any) => (
        <button
          className="text-blue-400 hover:underline"
          onClick={() => handleView(record)}
        >
          View
        </button>
      ),
    },
  ];

  return (
    <div className="p-4 text-white min-h-[calc(100vh-120px)]  space-y-6 ">
      <div className="flex items-center gap-2 text-[24px] font-semibold">
        <IoMdArrowRoundBack
          className="text-[30px] cursor-pointer"
          onClick={() => router.back()}
        />
        Total Revenue
      </div>

      {/* Charts Section */}
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Bar Chart */}
        <div className="flex-1 bg-[#151838] p-4 rounded-xl shadow">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-semibold">Total Revenue</h3>
            <span className="text-cyan-400">$450.6k</span>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData}>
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
          <p className="text-center mt-2 text-cyan-400 text-sm">
            Monthly Chart
          </p>
        </div>

        {/* Line Chart */}
        <div className="w-full lg:max-w-[400px] bg-[#151838] p-4 rounded-xl shadow">
          <h3 className="text-lg mb-2">Daily Earnings</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={lineData}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip
                formatter={(value: number) => [`$${value}`, "Earnings"]}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#6366f1"
                strokeWidth={2}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex items-center justify-center gap-3 mt-3">
            <h1 className="text-white font-bold text-[20px]">30%</h1>
            <div className="text-[12px]">
              <p>Performance is 30%</p>
              <p>Better compared to last week</p>
            </div>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-transparent p-4 rounded-md mt-6">
        <h3 className="text-lg font-semibold mb-4">Recent Payments</h3>

        <div className="responsive-scroll">
          <CustomTable
            columns={columns}
            data={initialData}
            className="custom-ant-table text-white"
          />
          <div className="text-center text-blue-400 mt- cursor-pointer">
            View All
          </div>
        </div>
      </div>

      {/* Payment Details Modal */}
      <Modal
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
        centered
        closable={false}
        className="dark-modal !w-[1000px]"
      >
        <div className="flex items-center gap-2 text-[24px] font-semibold">
          <IoMdArrowRoundBack
            className="text-[30px] cursor-pointer"
            onClick={() => setIsModalOpen(false)}
          />
          Payment Details
        </div>
        <div className="px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mt-10">
            <div>
              <label>Payment ID</label>
              <input readOnly value={selectedRow?.id || "TX485"} />
            </div>
            <div>
              <label>Date and Time</label>
              <input readOnly value="15/07/2024, 08:30 am" />
            </div>
            <div>
              <label>User Name</label>
              <input readOnly value="Jos Hazel" />
            </div>
            <div>
              <label>Vendor Name</label>
              <input readOnly value="James Williams" />
            </div>
            <div>
              <label>Amount</label>
              <input readOnly value={selectedRow?.amount || "$999"} />
            </div>
            <div>
              <label>Purchased Plan Name</label>
              <input readOnly value="Striker" />
            </div>
            <div>
              <label>Payment Method</label>
              <input readOnly value="Stripe" />
            </div>
            <div>
              <label>Status</label>
              <input readOnly value={selectedRow?.status || "Successful"} />
            </div>
            <div>
              <label>Card Number</label>
              <input readOnly value="4545 5468 3548 6548" />
            </div>
            <div>
              <label>CVC</label>
              <input readOnly value="3211" />
            </div>
          </div>

          <div className="flex justify-center gap-10 mt-7">
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="btn-delete w-[180px] py-1"
            >
              Delete
            </button>
            <button className="btn-read w-[180px] py-1" onClick={handleDelete}>
              Mark as Read
            </button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        open={showDeleteConfirm}
        onCancel={() => setShowDeleteConfirm(false)}
        footer={null}
        centered
        closable={false}
        className="dark-modal !w-[539px]"
      >
        <div className="flex items-center justify-center h-[377px]">
          <div className="p-6 rounded-md  w-full max-w-[539px] mx-4 text-center flex justify-center items-center flex-col">
            <h2 className="text-xl font-semibold text-white">
              Are you sure you want to delete this?
            </h2>
            <div className="flex justify-center gap-8 mt-14">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="border border-gray-300 text-white px-10 py-2 rounded hover:bg-gray-100 hover:text-black transition cursor-pointer"
              >
                Back
              </button>
              <button
                onClick={handleDelete}
                className="bg-red-500 text-white px-10 py-2 rounded hover:bg-red-600 transition cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
