import Image from "next/image";
import React from "react";
import { RiHome5Line } from "react-icons/ri";

const Navbar = () => {
  return (
    <div className="h-[60px] flex items-center  p-7 mt-3">
      <div className="flex justify-between items-center w-full">
        <h1 className="xl:text-[24px] lg:text-[20px] md:text-[18px] text-[16px] font-semibold">
          Congratulations John! 🎉
        </h1>
        <div className="flex items-center gap-5">
          <div className="bg-[#1C1F3E] p-2 rounded-2xl">
            {" "}
            <Image
              src={"/assets/dashboard/bell.png"}
              priority
              alt="Logo"
              width={24}
              height={24}
              className="object-cover"
            />
          </div>
          <Image
            src={"/assets/dashboard/profile.png"}
            priority
            alt="Logo"
            width={54}
            height={54}
            className=""
          />
        </div>
      </div>
      <div className=""></div>
    </div>
  );
};

export default Navbar;
