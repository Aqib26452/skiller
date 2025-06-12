import Image from "next/image";
import React from "react";
import { RiHome5Line } from "react-icons/ri";
import { FaBell } from "react-icons/fa";
import { useState } from "react";
import { FaDollarSign, FaEuroSign } from "react-icons/fa";

const AdminNavbar = () => {
  const [currency, setCurrency] = useState("USD");

  const toggleCurrency = () => {
    setCurrency((prev) => (prev === "USD" ? "EUR" : "USD"));
  };
  return (
    <div className="h-[60px] flex items-center  p-7 mt-3">
      <div className="flex justify-between items-center w-full">
        <h1 className="xl:text-[24px] lg:text-[20px] md:text-[18px] text-[16px] font-semibold">
          Welcome Back John! 🎉
        </h1>
        <div className="flex items-center gap-5">
          <div className="">
            <button
              onClick={toggleCurrency}
              className="flex flex-col items-center justify-center p-2 text-white"
            >
              <div className="relative w-24 h-4 bg-[#1a1d3d] rounded-full flex items-center justify-center mt-4">
                <div
                  className="absolute left-[15px] top-1/2  w-7 h-7 bg-white rounded-full flex items-center justify-center transition-all duration-300"
                  style={{
                    transform:
                      currency === "USD"
                        ? "translate(0, -50%)"
                        : "translate(40px, -50%)",
                  }}
                >
                  {currency === "USD" ? (
                    <FaDollarSign className="text-[#1a1d3d]" />
                  ) : (
                    <FaEuroSign className="text-[#1a1d3d]" />
                  )}
                </div>
              </div>
              <span className="mt-1 text-sm">{currency}</span>
            </button>
          </div>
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

export default AdminNavbar;
