"use client";
import React from "react";

import Image from "next/image";

// 1. Define prop types
interface ButtonProps {
  text: string;
  img?: string;
  className?: string;
  onClick?: () => void;
  minHeight?: string | number;
  maxHeight?: string | number;
  minWidth?: string | number;
  maxWidth?: string | number;
  height?: string | number;
  width?: string | number;
  padding?: string;
  disabled?: boolean;
  imgClass?: string;
  loading?: boolean;
  imgWidth?: number;
  imgHeight?: number;
  showAlert?: boolean;
  alertMessage?: string;
}

// 2. Add types to props
const Button: React.FC<ButtonProps> = ({
  text,
  img,
  className = "",
  onClick,
  minHeight,
  maxHeight,
  minWidth,
  height,
  width,
  disabled = false,
  imgClass = "",
  loading = false,
  maxWidth,
  padding,
  imgWidth,
  imgHeight,
  showAlert = false,
  alertMessage = "Button clicked!",
}) => {
  const buttonStyle = {
    minHeight,
    maxHeight,
    minWidth,
    maxWidth,
    height,
    width,
    padding,
  };

  const isDisabled = loading || disabled;
  const handleClick = () => {
    if (onClick) {
      onClick();
    }
    if (showAlert) {
      alert(alertMessage);
    }
  };
  return (
    <button
      className={`min-w-24 cursor-pointer text-base font-medium transition capitalize duration-150 ease-in-out rounded-[10px] bg-[#313EBE] text-white ${
        loading && "!cursor-not-allowed"
      } ${className}`}
      style={buttonStyle}
      onClick={handleClick}
      disabled={isDisabled}
    >
      {img && (
        <Image
          src={img}
          alt="img"
          className={`size-5 ${imgClass}`}
          width={imgWidth}
          height={imgHeight}
        />
      )}
      <span>{text}</span>
    </button>
  );
};

export default Button;
