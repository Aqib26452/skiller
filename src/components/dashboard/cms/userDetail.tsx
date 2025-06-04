"use client";
import React, { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { IoMdArrowRoundBack } from "react-icons/io";
import Image from "next/image";
import { FaCamera } from "react-icons/fa";
import Button from "@/components/shared/button";
import Input from "@/components/shared/input";
import { RiDeleteBin6Line } from "react-icons/ri";

export default function UserDetails() {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { id: userId } = useParams();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    ranking: "",
    skills: "",
  });
  const handleDelete = () => {
    alert("Item deleted");
    closeModal();
  };

  const [imagePreview, setImagePreview] = useState(
    "/assets/dashboard/playerProfile.png"
  );

  useEffect(() => {
    const storedUser = localStorage.getItem("selectedUser");
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setFormData({
        firstname: user.firstname || "",
        lastname: user.lastname || "",
        email: user.email || "",
        ranking: user.ranking || "",
        skills: user.skills || "",
      });
      if (user.image) {
        setImagePreview(user.image);
      }
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageURL = URL.createObjectURL(file);
      setImagePreview(imageURL);

      // Optional: Save to localStorage
      const updatedUser = { ...formData, image: imageURL };
      localStorage.setItem("selectedUser", JSON.stringify(updatedUser));
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="text-white p-6">
      <div className="flex items-center gap-2 text-[24px] font-semibold">
        <IoMdArrowRoundBack
          className="text-[30px] cursor-pointer"
          onClick={() => router.back()}
        />
        Player Detail
      </div>

      <div className="mt-6 flex w-full md:flex-row flex-col justify-around md:px-10  gap-8">
        {/* Profile Image Section */}
        <div className="flex flex-col items-center">
          <div className="relative w-[115px] h-[115px]">
            <Image
              alt="Player Profile"
              src={"/assets/dashboard/userProfile.png"}
              fill
              className="rounded-full object-cover border-2 border-gray-500"
            />
            <div
              className="bg-white w-11 h-11 flex justify-center items-center rounded-full cursor-pointer absolute bottom-0 right-0"
              onClick={triggerFileSelect}
            >
              <FaCamera className="bg-blue-500 w-9 h-9 p-2 rounded-full" />
            </div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageUpload}
              accept="image/*"
              className="hidden"
            />
          </div>
          <Button
            text="Edit Profile"
            className="bg-[#353954] text-white py-1 px-3 mt-7 !rounded-[5px]"
            onClick={triggerFileSelect}
          />
        </div>

        {/* Form Section */}
        <div className="mt-6 max-w-[1100px] w-full">
          <div className="flex sm:flex-row flex-col md:gap-20 sm:gap-10 gap-5">
            <Input
              label="First Name"
              type="text"
              name="firstname"
              value={formData.firstname}
              onChange={handleChange}
              placeholder="James"
              className="w-full"
            />
            <Input
              label="Last Name"
              type="text"
              name="lastname"
              value={formData.lastname}
              onChange={handleChange}
              placeholder="abcd"
              className="w-full"
            />
          </div>

          <Input
            label="Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email"
            className="w-full md:mt-10 mt-4"
          />

          <h2 className="text-[24px] md:mt-10 mt-4 font-bold sm:text-left text-center">
            Skills
          </h2>

          <div className="flex sm:flex-row flex-col md:gap-20 sm:gap-10 gap-5">
            <Input
              label="Skills"
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="Skills"
              className="w-full"
            />
            <Input
              label="Ranking"
              type="text"
              name="ranking"
              value={formData.ranking}
              onChange={handleChange}
              placeholder="Ranking"
              className="w-full"
            />
          </div>

          <div className="md:mt-20 mt-10 flex justify-around">
            <div
              className="flex items-center gap-2 text-[20px] text-red-500 sm:w-[209px] sm:px-0 px-5 h-[50px] border border-red-500 rounded-[10px] justify-center cursor-pointer"
              onClick={openModal}
            >
              <RiDeleteBin6Line className="w-6 h-6" />
              Delete
            </div>
            <Button
              text="Save Changes"
              className="text-white sm:w-[209px]  sm:px-0 px-5 h-[50px] !rounded-[10px]"
              onClick={() => router.push("/dashboard/CMS/cms-screen1")}
              showAlert={true}
              alertMessage="Changes saved!"
            />
          </div>
        </div>
      </div>
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex items-center justify-center">
          <div className="gradient-bg p-6 rounded-md shadow-lg w-full max-w-[539px] h-[377px] mx-4 text-center flex justify-center items-center flex-col">
            <h2 className="text-xl font-semibold text-white">
              Are you sure you want to delete this?
            </h2>

            <div className="flex justify-center gap-8 mt-14">
              <button
                onClick={closeModal}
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
}
