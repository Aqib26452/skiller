"use client";

import { useState, useRef } from "react";

import React from "react";
import { useRouter } from "next/navigation";
import { IoMdArrowRoundBack } from "react-icons/io";
import { Button } from "antd";
import { MdOutlineCloudDownload } from "react-icons/md";
import { RxCross2 } from "react-icons/rx";

import { FaCloudDownloadAlt } from "react-icons/fa";

const UploadedFile = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>("Strikers");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (file) {
      const maxSize = 50 * 1024 * 1024; // 50MB
      const validTypes = ["image/jpeg", "image/png", "image/pdg", "video/mp4"];

      if (!validTypes.includes(file.type)) {
        setError("Only JPEG, PNG, PDG, and MP4 formats are allowed.");
        setSelectedFile(null);
        return;
      }

      if (file.size > maxSize) {
        setError("File size should be under 50MB.");
        setSelectedFile(null);
        return;
      }

      setSelectedFile(file);
      setError("");
    }
  };

  const tabs = ["Strikers", "Midfielders", "Defenders", "GoalKeepers"] as const;
  type Tab = (typeof tabs)[number];
  return (
    <div>
      <div className="flex items-center gap-2 text-[24px] font-semibold">
        <IoMdArrowRoundBack
          className="text-[30px] cursor-pointer"
          onClick={() => router.back()}
        />
        Training Plans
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

        <h1 className="text-[18px] font-semibold mt-10">Update Content</h1>
      </div>
      <div className=" flex items-center justify-center mt-10">
        <div className="bg-[#14194b] rounded-md shadow-lg max-w-[650px] w-full  text-white border border-gray-600">
          <div className="flex justify-between items-center border-b border-gray-500  mb-4 px-4 py-4">
            <div className="flex gap-2">
              <FaCloudDownloadAlt className="text-2xl " />
              <div className="">
                <h2 className="text-[20px] font-semibold">Upload Files</h2>
                <h2>Select and upload files of your own choice</h2>
              </div>
            </div>
            <button className="text-white hover:text-red-500 text-xl font-bold">
              <RxCross2 onClick={() => router.back()} />
            </button>
          </div>
          <div className="py-4 px-10">
            <label
              htmlFor="file"
              className="flex flex-col items-center justify-center border border-dashed border-gray-400 p-5 rounded-md cursor-pointer hover:border-blue-500 transition mb-4"
            >
              <div className="text-center text-gray-500">
                <MdOutlineCloudDownload className="mx-auto mt-2 text-2xl" />
                <p className="text-[20px] mt-2">
                  Choose a file or drag & drop it here
                </p>
                <p className="text-[20px] mt-10 ">
                  JPEG, PNG, PDG, and MP4 formats, up to 50MB
                </p>
              </div>
              <input
                id="file"
                type="file"
                accept=".jpeg,.png,.pdg,.mp4"
                onChange={handleFileChange}
                className="hidden"
              />

              <button
                className="border-3 border-gray-500  py-2 rounded-[10px] hover:text-gray-400 transition mt-9 px-10 text-gray-500 mb-3"
                onClick={() => router.push("/dashboard/CMS/save-changes")}
              >
                Browse File
              </button>
            </label>
          </div>

          {selectedFile && (
            <p className="text-green-400 text-sm mt-2">
              Selected: {selectedFile.name}
            </p>
          )}

          {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
        </div>
      </div>
    </div>
  );
};

export default UploadedFile;
