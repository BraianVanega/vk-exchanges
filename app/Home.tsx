"use client";
import Image from "next/image";
import { Content } from "@/components/Content";
import { Switch } from "@/components";
import { useState } from "react";

export const Home = () => {
  const [isARS, setIsARS] = useState(false);
  return (
    <div className="flex flex-col gap-4 items-center">
      <Image
        className="w-32 h-32"
        src="/images/logo.jpg"
        alt="Logo"
        width={180}
        height={38}
        priority
      />

      <div className="flex gap-4 items-center flex-col">
        <Switch isARS={isARS} setIsARS={setIsARS} />
        <Content isARS={isARS} />
      </div>
    </div>
  );
};
