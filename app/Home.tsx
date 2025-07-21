"use client";
import Image from "next/image";
import { FormARS, FormUSD, Switch } from "@/components";
import { useState } from "react";

export const Home = ({
  usdPriceExternal,
  wiseInfo,
}: {
  usdPriceExternal: number;
  wiseInfo: any;
}) => {
  const [isARS, setIsARS] = useState(true);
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
        <h1 className="text-2xl font-bold text-center">
          ¿Qué operación deseas realizar?
        </h1>
        <Switch isARS={isARS} setIsARS={setIsARS} />
        <div className="w-full h-[65%]">
          {isARS ? (
            <FormARS usdPriceExternal={usdPriceExternal} wiseInfo={wiseInfo} />
          ) : (
            <FormUSD />
          )}
        </div>
      </div>
    </div>
  );
};
