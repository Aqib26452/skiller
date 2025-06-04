"use client";
import React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button, Collapse } from "antd";
import { LeftOutlined, EyeOutlined } from "@ant-design/icons";
import CustomTable from "../../shared/table";
import { IoMdArrowRoundBack } from "react-icons/io";
import Strikers from "../../../app/dashboard/CMS/strickers/page";
import Midfielders from "../../../app/dashboard/CMS/midfielder/page";
import Defenders from "../../../app/dashboard/CMS/defender/page";
import GoalKeepers from "../../../app/dashboard/CMS/goalkeeper/goalkeeper";
import { IoChevronForward } from "react-icons/io5";
import "../../../app/style/table.css";

const columns = (router: any) => [
  {
    title: "Name",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "Email",
    dataIndex: "email",
    key: "email",
  },
  {
    title: "Ranking",
    dataIndex: "ranking",
    key: "ranking",
  },
  {
    title: "Joining Date",
    dataIndex: "joiningDate",
    key: "joiningDate",
  },
  {
    title: "Action",
    key: "action",
    render: () => (
      <span
        className="cursor-pointer text-blue-400"
        onClick={() => {
          router.push("/dashboard/CMS/user-details");
        }}
      >
        View
      </span>
    ),
  },
];

const data = [
  {
    key: 1,
    name: "james",
    email: "james@example.com",
    ranking: "#4",
    joiningDate: "May 13, 2022",
  },
  {
    key: 2,
    name: "woakes",
    email: "Woakes@example.com",
    ranking: "#1",
    joiningDate: "May 13, 2022",
  },
  {
    key: 3,
    name: "Ben",
    email: "Ben@example.com",
    ranking: "#3",
    joiningDate: "May 13, 2022",
  },
  {
    key: 4,
    name: "james",
    email: "james@example.com",
    ranking: "#7",
    joiningDate: "May 13, 2022",
  },
  {
    key: 5,
    name: "Rossow",
    email: "Rossow@example.com",
    ranking: "#9",
    joiningDate: "May 13, 2022",
  },
];

const tabs = ["Strikers", "Midfielders", "Defenders", "GoalKeepers"] as const;
type Tab = (typeof tabs)[number];

const componentsMap = {
  Strikers: Strikers,
  Midfielders: Midfielders,
  Defenders: Defenders,
  GoalKeepers: GoalKeepers,
};

export default function CMS() {
  const router = useRouter();
  const [activeTab, setActiveTab] = React.useState<Tab>("Strikers");

  const ActiveComponent = componentsMap[activeTab];

  return (
    <div className="min-h-[calc(100vh-120px)]  text-white sm:p-6">
      <div className="flex items-center gap-2 text-[24px] font-semibold">
        <IoMdArrowRoundBack
          className="text-[30px] "
          onClick={() => router.back()}
        />{" "}
        Training Plans
      </div>
      <div>
        {/* Tabs */}
        <div className="flex flex-wrap sm:flex-nowrap gap-2 mt-10 border rounded-[10px] border-gray-200 max-w-[535px]">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`
        text-white font-medium h-10 rounded-[10px]
        sm:flex-1 w-[calc(50%-4px)] sm:w-auto
        ${activeTab === tab ? "bg-[#7C7E90]" : "bg-transparent"}
      `}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Render Active component */}
        {/* <div>{ActiveComponent && <ActiveComponent />}</div> */}
      </div>

      <div
        onClick={() => router.push("/dashboard/CMS/cms-screen2")}
        className="flex justify-between items-center sm:px-12 px-3 h-[64px] bg-[#1C1F3E] rounded-[10px] mt-10 cursor-pointer"
      >
        <h1 className="text-[18px] font-semibold">Fundamental Core Skills</h1>
        <IoChevronForward color="white" />
      </div>
      <div
        onClick={() => router.push("/dashboard/CMS/cms-screen2")}
        className="flex justify-between items-center sm:px-12 px-3  h-[64px] bg-[#1C1F3E] rounded-[10px] mt-10 cursor-pointer"
      >
        <h1 className="text-[18px] font-semibold">
          {" "}
          Advanced Attacking Skills
        </h1>
        <IoChevronForward color="white" />
      </div>

      <h2 className="text-lg font-semibold mt-10 mb-7">Subscribers</h2>
      <div className="responsive-scroll">
        <CustomTable
          columns={columns(router)}
          data={data}
          className="custom-ant-table "
        />
        <div className="text-center text-blue-400 mt- cursor-pointer">
          View All
        </div>
      </div>
    </div>
  );
}
