"use client";
import React from "react";
import Strikers from "../../../app/dashboard/CMS/strickers/page";
import Midfielders from "../../../app/dashboard/CMS/midfielder/page";
import Defenders from "../../../app/dashboard/CMS/defender/page";
import GoalKeepers from "../../../app/dashboard/CMS/goalkeeper/goalkeeper";
import { useRouter } from "next/navigation";
import { IoMdArrowRoundBack } from "react-icons/io";
import { Button } from "antd";
import Buttons from "@/components/shared/button";
import { IoChevronForward } from "react-icons/io5";
import Image from "next/image";

const Cms2 = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = React.useState<Tab>("Strikers");

  const tabs = ["Strikers", "Midfielders", "Defenders", "GoalKeepers"] as const;
  type Tab = (typeof tabs)[number];

  const handleNavigate = () => {
    router.push("/dashboard/CMS/save-changes"); // Change to your actual path
  };
  const componentsMap = {
    Strikers: Strikers,
    Midfielders: Midfielders,
    Defenders: Defenders,
    GoalKeepers: GoalKeepers,
  };

  return (
    <div>
      <div className="flex justify-between">
        <div className="flex items-center gap-2 text-[24px] font-semibold">
          <IoMdArrowRoundBack
            className="text-[30px] cursor-pointer"
            onClick={() => router.back()}
          />{" "}
          Training Plans
        </div>
        <div className="w-[200px] ">
          {" "}
          <Buttons
            text="Add"
            className="py-3 w-full"
            onClick={handleNavigate}
          />
        </div>
      </div>
      <div>
        {/* Tabs */}
        <div className="flex gap-3 mt-10 border-1 rounded-[10px] h-[40px] border-gray-200 max-w-[535px] justify-between ">
          {tabs.map((tab) => (
            <Button
              key={tab}
              style={{
                backgroundColor: activeTab === tab ? "#7C7E90" : "transparent",
                color: "#fff",
                border: activeTab === tab ? "none" : "none",
                width: "100%",
                height: "100%",
                borderRadius: "10px",
              }}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </Button>
          ))}
        </div>
        <h1 className="text-[18px] font-semibold mt-10">
          Fundamental Core Skills
        </h1>

        <div className="">
          <div
            onClick={() => router.push("/dashboard/CMS/cms-screen3")}
            className=" max-w-[1071px] mx-auto flex justify-between items-center px-12 h-[64px] bg-[#1C1F3E] rounded-[10px] mt-10 cursor-pointer"
          >
            <div className="flex items-center gap-8 ">
              <div className="w-[57px] h-[53px] relative">
                <Image
                  src="/assets/dashboard/cms2img.png"
                  priority
                  alt="Logo"
                  width={57}
                  height={53}
                />
                <Image
                  src="/assets/dashboard/cmsvedioimg.png"
                  priority
                  alt="Logo"
                  width={16}
                  height={16}
                  className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2"
                />
              </div>
              <h1 className="text-[18px] font-semibold">Intercepting</h1>
            </div>
            <div className="flex items-center gap-3">
              <p className="text-[12px]">Duration: 05:30 min</p>
              <IoChevronForward color="white" />
            </div>
          </div>
          <div
            onClick={() => router.push("/dashboard/CMS/cms-screen3")}
            className=" max-w-[1071px] mx-auto flex justify-between items-center px-12 h-[64px] bg-[#1C1F3E] rounded-[10px] mt-10 cursor-pointer"
          >
            <div className="flex items-center gap-8 ">
              <div className="w-[57px] h-[53px] relative">
                <Image
                  src="/assets/dashboard/cms2img.png"
                  priority
                  alt="Logo"
                  width={57}
                  height={53}
                />
                <Image
                  src="/assets/dashboard/cmsvedioimg.png"
                  priority
                  alt="Logo"
                  width={16}
                  height={16}
                  className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2"
                />
              </div>
              <h1 className="text-[18px] font-semibold">Positioning</h1>
            </div>
            <div className="flex items-center gap-3">
              <p className="text-[12px]">Duration: 05:30 min</p>
              <IoChevronForward color="white" />
            </div>
          </div>
          <div
            onClick={() => router.push("/dashboard/CMS/cms-screen3")}
            className=" max-w-[1071px] mx-auto flex justify-between items-center px-12 h-[64px] bg-[#1C1F3E] rounded-[10px] mt-10 cursor-pointer"
          >
            <div className="flex items-center gap-8 ">
              <div className="w-[57px] h-[53px] relative">
                <Image
                  src="/assets/dashboard/cms2img.png"
                  priority
                  alt="Logo"
                  width={57}
                  height={53}
                />
                <Image
                  src="/assets/dashboard/cmsvedioimg.png"
                  priority
                  alt="Logo"
                  width={16}
                  height={16}
                  className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2"
                />
              </div>
              <h1 className="text-[18px] font-semibold">Marking</h1>
            </div>
            <div className="flex items-center gap-3">
              <p className="text-[12px]">Duration: 05:30 min</p>
              <IoChevronForward color="white" />
            </div>
          </div>
          <div
            onClick={() => router.push("/dashboard/CMS/cms-screen3")}
            className=" max-w-[1071px] mx-auto flex justify-between items-center px-12 h-[64px] bg-[#1C1F3E] rounded-[10px] mt-10 cursor-pointer"
          >
            <div className="flex items-center gap-8 ">
              <div className="w-[57px] h-[53px] relative">
                <Image
                  src="/assets/dashboard/cms2img.png"
                  priority
                  alt="Logo"
                  width={57}
                  height={53}
                />
                <Image
                  src="/assets/dashboard/cmsvedioimg.png"
                  priority
                  alt="Logo"
                  width={16}
                  height={16}
                  className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2"
                />
              </div>
              <h1 className="text-[18px] font-semibold">Marking</h1>
            </div>
            <div className="flex items-center gap-3">
              <p className="text-[12px]">Duration: 05:30 min</p>
              <IoChevronForward color="white" />
            </div>
          </div>
          <div
            onClick={() => router.push("/dashboard/CMS/cms-screen3")}
            className=" max-w-[1071px] mx-auto flex justify-between items-center px-12 h-[64px] bg-[#1C1F3E] rounded-[10px] mt-10 cursor-pointer"
          >
            <div className="flex items-center gap-8 ">
              <div className="w-[57px] h-[53px] relative">
                <Image
                  src="/assets/dashboard/cms2img.png"
                  priority
                  alt="Logo"
                  width={57}
                  height={53}
                />
                <Image
                  src="/assets/dashboard/cmsvedioimg.png"
                  priority
                  alt="Logo"
                  width={16}
                  height={16}
                  className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2"
                />
              </div>
              <h1 className="text-[18px] font-semibold">Marking</h1>
            </div>
            <div className="flex items-center gap-3">
              <p className="text-[12px]">Duration: 05:30 min</p>
              <IoChevronForward color="white" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cms2;
