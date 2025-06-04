"use client";
import React, { ChangeEvent, useState } from "react";

type SimpleInputProps = {
  label?: string;
  type?: string;
  name: string;
  id?: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  className?: string;
  labelClass?: string;
  inputClass?: string;
  showPasswordToggle?: boolean;
};

const Input: React.FC<SimpleInputProps> = ({
  label,
  type = "text",
  name,
  id,
  value,
  onChange,
  placeholder = "Enter here...",
  className = "",
  labelClass = "",
  inputClass = "",
  showPasswordToggle = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const handleToggle = () => setShowPassword((prev) => !prev);

  const inputType = type === "password" && showPassword ? "text" : type;

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && (
        <label htmlFor={id || name} className={`font-medium ${labelClass}`}>
          {label}
        </label>
      )}
      <div className="relative">
        <input
          type={inputType}
          name={name}
          id={id}
          //   value={value}
          //   onChange={onChange}
          placeholder={placeholder}
          className={`w-full border border-gray-300 rounded px-3 py-2 ${inputClass}`}
        />
        {type === "password" && showPasswordToggle && (
          <span
            className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-blue-500 cursor-pointer select-none"
            onClick={handleToggle}
          >
            {showPassword ? "Hide" : "Show"}
          </span>
        )}
      </div>
    </div>
  );
};

export default Input;
