"use client";

import { useState, useRef } from "react";
import React from "react";
import { useRouter } from "next/navigation";
import { IoMdArrowRoundBack } from "react-icons/io";
import { MdOutlineCloudDownload } from "react-icons/md";
import { FaPause } from "react-icons/fa";
import { BsFillSkipStartFill } from "react-icons/bs";

const SaveChanges = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>("Strikers");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const thumbnailInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const tabs = ["Strikers", "Midfielders", "Defenders", "GoalKeepers"] as const;
  type Tab = (typeof tabs)[number];

  const handleBrowseClick = () => fileInputRef.current?.click();
  const handleBrowseThumbnailClick = () => thumbnailInputRef.current?.click();
  const handleNavigate = () => router.push("/dashboard/CMS");

  const handleUpdate = () => {
    router.push("uploaded-file");
  };
  const validateFile = (file: File) => {
    const validTypes = ["image/jpeg", "image/png", "image/pdg", "video/mp4"];
    const maxSize = 50 * 1024 * 1024;
    if (!validTypes.includes(file.type)) {
      return "Only JPEG, PNG, PDG, and MP4 formats are allowed.";
    }
    if (file.size > maxSize) {
      return "File size should be under 50MB.";
    }
    return "";
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const validationError = validateFile(file);
    if (validationError) {
      setError(validationError);
      setSelectedFile(null);
    } else {
      setSelectedFile(file);
      setError("");
    }
  };

  const handleThumbnailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const validationError = validateFile(file);
    if (validationError) {
      setError(validationError);
      setThumbnailFile(null);
    } else {
      setThumbnailFile(file);
      setError("");
    }
  };

  const handlePlayPause = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleStop = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      setIsPlaying(false);
    }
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
        <div className="flex flex-wrap sm:flex-nowrap gap-2 mt-10 border rounded-[10px] border-gray-200 max-w-[535px]">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`text-white font-medium h-10 rounded-[10px]
              sm:flex-1 w-[calc(50%-4px)] sm:w-auto ${
                activeTab === tab ? "bg-[#7C7E90]" : "bg-transparent"
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <h1 className="text-[18px] font-semibold mt-10">Update Content</h1>

        <div className="flex sm:flex-row flex-col mt-14 gap-5 items-center">
          <div className="w-full">
            <p className="text-[16px]">Title</p>
            <input
              type="text"
              placeholder="Power Shot"
              className="border-2 border-gray-600 w-full px-3 py-2 rounded-[10px] mt-1"
            />

            <div className="mt-3">
              <p className="text-[16px]">Duration</p>
              <input
                type="text"
                placeholder="06:00 min"
                className="border-2 border-gray-600 w-full px-3 py-2 rounded-[10px] mt-1"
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
                <label className="flex flex-col items-center justify-center border border-dashed border-gray-400 p-5 rounded-md cursor-pointer hover:border-blue-500 transition mb-4">
                  <MdOutlineCloudDownload className="mx-auto mt-2 text-2xl text-gray-500" />
                  <p className="text-[16px] mt-2 text-gray-500">
                    Choose a video MP4
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".jpeg,.png,.pdg,.mp4"
                    onChange={handleFileChange}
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
            placeholder="Lorem Ipsum es simplemente el texto de relleno..."
            className="border-2 border-gray-600 w-full px-3 h-[156px] py-2 rounded-[10px] mt-1 resize-none"
          />
        </div>

        <div className="mt-5">
          <p className="text-[14px] mb-2">Thumbnail</p>
          <div className="w-full max-w-[167px] relative">
            {thumbnailFile ? (
              <div className="relative">
                <img
                  src={URL.createObjectURL(thumbnailFile)}
                  alt="Thumbnail Preview"
                  className="w-full rounded-md border border-gray-500 object-cover"
                />
              </div>
            ) : (
              <div>
                <label className="flex flex-col items-center justify-center border border-dashed border-gray-400 p-5 rounded-md cursor-pointer hover:border-blue-500 transition">
                  <MdOutlineCloudDownload className="mx-auto mt-2 text-2xl text-gray-500" />
                  <p className="text-[14px] mt-2 text-gray-500">
                    Choose thumbnail
                  </p>
                  <input
                    ref={thumbnailInputRef}
                    type="file"
                    accept=".jpeg,.png,.pdg"
                    onChange={handleThumbnailChange}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={handleBrowseThumbnailClick}
                    className="border border-gray-500 py-2 px-4 rounded-[10px] hover:text-gray-400 transition mt-6 text-gray-500"
                  >
                    Browse File
                  </button>
                </label>
                {error && <p className="text-red-400 text-sm">{error}</p>}
              </div>
            )}

            <div className="text-center">
              <button
                onClick={handleUpdate}
                className="text-white underline cursor-pointer"
              >
                Update
              </button>
            </div>
          </div>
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
