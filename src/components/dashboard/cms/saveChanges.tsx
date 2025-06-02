"use client";

import { useState, useRef } from "react";
import React from "react";
import { useRouter } from "next/navigation";
import { IoMdArrowRoundBack } from "react-icons/io";
import { Button } from "antd";
import { MdOutlineCloudDownload } from "react-icons/md";

const SaveChanges = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>("Strikers");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const tabs = ["Strikers", "Midfielders", "Defenders", "GoalKeepers"] as const;
  type Tab = (typeof tabs)[number];

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };
  const handleNavigate = () => {
    router.push("/dashboard/CMS");
  };

  return (
    <div>
      <div className="flex items-center gap-2 text-[24px] font-semibold">
        <IoMdArrowRoundBack
          className="text-[30px] cursor-pointer"
          onClick={() => router.back()}
        />
        Training Plans
      </div>

      <div>
        <div className="flex gap-3 mt-10 border rounded-[10px] h-[40px] border-gray-200 max-w-[535px] justify-between">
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

        <div className="flex mt-14 gap-5 items-center">
          <div className="w-full">
            <div className="w-full">
              <p className="text-[16px]">Title</p>
              <input
                type="text"
                name="title"
                placeholder="Power Shot"
                className="focus-none border-2 border-gray-600 w-full px-3 py-2 rounded-[10px] mt-1"
              />
            </div>
            <div className="mt-3">
              <p className="text-[16px]">Duration</p>
              <input
                type="text"
                name="duration"
                placeholder="06:00 min"
                className="focus-none border-2 border-gray-600 w-full px-3 py-2 rounded-[10px] mt-1"
              />
            </div>
          </div>

          <div className="w-full max-w-[335px]">
            {selectedFile && selectedFile.type === "video/mp4" ? (
              <video
                controls
                src={URL.createObjectURL(selectedFile)}
                className="w-full rounded-md border border-gray-500"
              />
            ) : (
              <div className="py-4 px-6">
                <label
                  htmlFor="file"
                  className="flex flex-col items-center justify-center border border-dashed border-gray-400 p-5 rounded-md cursor-pointer hover:border-blue-500 transition mb-4"
                >
                  <div className="text-center text-gray-500">
                    <MdOutlineCloudDownload className="mx-auto mt-2 text-2xl" />
                    <p className="text-[16px] mt-2">
                      Choose a file or drag & drop it here JPEG, PNG, PDG, and
                      MP4
                    </p>
                  </div>
                  <input
                    id="file"
                    ref={fileInputRef}
                    type="file"
                    accept=".jpeg,.png,.pdg,.mp4"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      const maxSize = 50 * 1024 * 1024;
                      const validTypes = [
                        "image/jpeg",
                        "image/png",
                        "image/pdg",
                        "video/mp4",
                      ];

                      if (!file) return;
                      if (!validTypes.includes(file.type)) {
                        setError(
                          "Only JPEG, PNG, PDG, and MP4 formats are allowed."
                        );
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
                    }}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={handleBrowseClick}
                    className="border border-gray-500 py-2 px-4 rounded-[10px] hover:text-gray-400 transition mt-6 text-gray-500"
                  >
                    Browse File
                  </button>
                </label>
                {error && <p className="text-red-400 text-sm">{error}</p>}
              </div>
            )}
          </div>
        </div>

        <div className="mt-5">
          <p className="text-[16px]">Description</p>
          <textarea
            name="description"
            placeholder="Lorem Ipsum es simplemente el texto de relleno..."
            className="focus:outline-none border-2 border-gray-600 w-full px-3 h-[156px] py-2 rounded-[10px] mt-1 resize-none"
          />
        </div>

        <button
          className="btn-style !px-5 mx-auto flex justify-center mt-10"
          onClick={handleNavigate}
        >
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default SaveChanges;
