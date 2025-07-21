"use client";
import { Button } from "@heroui/react";

export const CustomButton = ({ children, onClick }) => {
  return (
    <Button
      className="bg-linear-to-tr cursor-pointer hover:text-black hover:bg-white transition-all duration-300 from-green-500 px-10 py-2 to-black-500 text-white shadow-lg"
      radius="full"
      onClick={onClick}
    >
      {children}
    </Button>
  );
};
