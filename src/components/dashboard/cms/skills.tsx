"use client";
import React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button, Collapse } from "antd";
import { IoMdArrowRoundBack } from "react-icons/io";
import { IoChevronForward } from "react-icons/io5";
import Image from "next/image";

const tabs = ["Strikers", "Midfielders", "Defenders", "GoalKeepers"] as const;
type Tab = (typeof tabs)[number];

export default function Skills() {
  const router = useRouter();
  const [activeTab, setActiveTab] = React.useState<Tab>("Strikers");

  return (
    <div className="min-h-[calc(100vh-180px)]  text-white p-6">
      <div className="flex items-center gap-2 text-[24px] font-semibold">
        <IoMdArrowRoundBack
          className="text-[30px] cursor-pointer"
          onClick={() => router.back()}
        />{" "}
        Skills
      </div>
      <div className=" flex xl:justify-between justify-around  flex-wrap sm:gap-5 gap-1 mt-14">
        <div className="max-w-[168px] w-full">
          <Image
            src="/assets/dashboard/dribbling.png"
            width={168}
            height={186}
            alt="picture"
          />
          <h2 className="text-[24px] font-semibold text-center mt-2">
            Dribbling
          </h2>
        </div>
        <div className="max-w-[168px] w-full">
          <Image
            src="/assets/dashboard/dribbling.png"
            width={168}
            height={186}
            alt="picture"
          />
          <h2 className="text-[24px] font-semibold text-center mt-2">
            Shooting
          </h2>
        </div>
        <div className="max-w-[168px] w-full">
          <Image
            src="/assets/dashboard/dribbling.png"
            width={168}
            height={186}
            alt="picture"
          />
          <h2 className="text-[24px] font-semibold text-center mt-2">
            Passing
          </h2>
        </div>
        <div className="max-w-[168px] w-full">
          <Image
            src="/assets/dashboard/dribbling.png"
            width={168}
            height={186}
            alt="picture"
          />
          <h2 className="text-[24px] font-semibold text-center mt-2">
            Defending
          </h2>
        </div>
        <div className="max-w-[168px] w-full">
          <Image
            src="/assets/dashboard/dribbling.png"
            width={168}
            height={186}
            alt="picture"
          />
          <h2 className="text-[24px] font-semibold text-center mt-2">
            Goal Keeper
          </h2>
        </div>
      </div>

      <div
        onClick={() => router.push("/dashboard/CMS/cms-screen1")}
        className="flex justify-between items-center px-12 h-[64px] bg-[#1C1F3E] rounded-[10px] mt-10 cursor-pointer"
      >
        <div className="flex items-center gap-3">
          {" "}
          <Image
            src="/assets/dashboard/gridicons.png"
            width={24}
            height={24}
            alt="picture"
          />
          <h1 className="text-[18px] font-semibold">Training Plan</h1>
        </div>
        <div className="text-center text-blue-400 mt- cursor-pointer">
          View All
        </div>
      </div>
      <div
        onClick={() => router.push("/dashboard/CMS/cms-screen1")}
        className="flex justify-between items-center px-12 h-[64px] bg-[#1C1F3E] rounded-[10px] mt-10 cursor-pointer"
      >
        <div className="flex items-center gap-3">
          {" "}
          <Image
            src="/assets/dashboard/gridicons.png"
            width={24}
            height={24}
            alt="picture"
          />
          <h1 className="text-[18px] font-semibold">Single Sessions</h1>
        </div>

        <div className="text-center text-blue-400 mt- cursor-pointer">
          View All
        </div>
      </div>
    </div>
  );
}
