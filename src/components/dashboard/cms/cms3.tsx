"use client";

import { useState, useRef } from "react";
import React from "react";
import Strikers from "../../../app/dashboard/CMS/strickers/page";
import Midfielders from "../../../app/dashboard/CMS/midfielder/page";
import Defenders from "../../../app/dashboard/CMS/defender/page";
import GoalKeepers from "../../../app/dashboard/CMS/goalkeeper/goalkeeper";
import { useRouter } from "next/navigation";
import { IoMdArrowRoundBack } from "react-icons/io";
import { Button } from "antd";
import { IoChevronForward } from "react-icons/io5";
import Image from "next/image";
import { GrForwardTen } from "react-icons/gr";
import { GrBackTen } from "react-icons/gr";
import { IoIosPause } from "react-icons/io";
import { SiGoogledisplayandvideo360 } from "react-icons/si";
import { RxCross2 } from "react-icons/rx";

const Cms3 = () => {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeTab, setActiveTab] = useState<Tab>("Strikers");

  const tabs = ["Strikers", "Midfielders", "Defenders", "GoalKeepers"] as const;
  type Tab = (typeof tabs)[number];

  const componentsMap = {
    Strikers: Strikers,
    Midfielders: Midfielders,
    Defenders: Defenders,
    GoalKeepers: GoalKeepers,
  };

  const togglePlay = () => {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const skip = (seconds: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime += seconds;
    }
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handleDelete = () => {
    alert("Item deleted");
    closeModal();
  };

  return (
    <div>
      <div className="flex justify-between">
        <div className="flex items-center gap-2 text-[24px] font-semibold">
          <IoMdArrowRoundBack
            className="text-[30px] cursor-pointer"
            onClick={() => router.back()}
          />
          Training Plans
        </div>
      </div>

      <div className="">
        <div className="flex gap-3 mt-10 border rounded-[10px] h-[40px] border-gray-200 max-w-[535px] justify-between ">
          {tabs.map((tab) => (
            <Button
              key={tab}
              style={{
                backgroundColor: activeTab === tab ? "#7C7E90" : "transparent",
                color: "#fff",
                border: "none",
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
      </div>

      <div className="text-white p-4 rounded-lg max-w-sm w-full mx-auto mt-10">
        <p className="text-sm mb-2">
          Title: <strong>Intercepting</strong>
        </p>
        <div className="bg-[#141F5A] py-1 rounded-[10px] mb-5">
          <div className="relative mb-4">
            <video
              ref={videoRef}
              className="w-full rounded-lg"
              src="/vedio/dummyvedio.mp4"
            />
            <button
              className="absolute top-2 right-2 text-white text-lg cursor-pointer"
              onClick={() => router.back()}
            >
              <RxCross2 />
            </button>
          </div>

          <div className="flex items-center justify-center gap-4 text-white text-sm mb-4 cursor-pointer">
            <div
              onClick={() => skip(-10)}
              className="h-10 w-10 rounded-full bg-white relative"
            >
              <GrBackTen className="text-black w-5 h-5 absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2" />
            </div>
            <button
              onClick={togglePlay}
              className="text-lg cursor-pointer border h-10 w-10 rounded-full bg-white flex items-center justify-center"
            >
              {isPlaying ? (
                <IoIosPause className="text-black" />
              ) : (
                <SiGoogledisplayandvideo360 className="text-black" />
              )}
            </button>
            <div
              onClick={() => skip(10)}
              className="h-10 w-10 rounded-full bg-white relative cursor-pointer"
            >
              <GrForwardTen className="text-black w-5 h-5 absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <button
            className="bg-transparent cursor-pointer border max-w-[220px] border-red-500 text-red-500 px-10 py-2 rounded-md"
            onClick={openModal}
          >
            Delete
          </button>
          <button
            className="bg-blue-600 cursor-pointer hover:bg-blue-700 text-white px-10 py-2 rounded-md"
            onClick={() => router.push("/dashboard/CMS/save-changes")}
          >
            Update
          </button>
        </div>
      </div>

      {/* Custom Modal with Backdrop Blur */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex items-center justify-center">
          <div className="gradient-bg p-6 rounded-md shadow-lg w-full max-w-[539px] h-[377px] mx-4 text-center flex justify-center items-center flex-col">
            <h2 className="text-xl font-semibold text-white ">
              Are you sure you want to delete this?
            </h2>

            <div className="flex justify-center gap-8 mt-14">
              <button
                onClick={() => router.back()}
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
      )}
    </div>
  );
};

export default Cms3;
