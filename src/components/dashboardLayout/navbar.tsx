import Image from "next/image";
import React from "react";
import { RiHome5Line } from "react-icons/ri";
import { FaBell } from "react-icons/fa";

const Navbar = () => {
  return (
    <div className="h-[60px] flex items-center  p-7 mt-3">
      <div className="flex justify-between items-center w-full">
        <h1 className="xl:text-[24px] lg:text-[20px] md:text-[18px] text-[16px] font-semibold">
          Content Management System
        </h1>
        <div className="flex items-center gap-5">
          <div className="bg-[#1C1F3E] p-2 rounded-2xl">
            {" "}
            <FaBell className="text-[#2E3BB7] w-6 h-6" />
          </div>
          <Image
            src={"/assets/dashboard/userProfile.png"}
            priority
            alt="Logo"
            width={44}
            height={544}
            className="object-cover"
          />
        </div>
      </div>
      <div className=""></div>
    </div>
  );
};

export default Navbar;
