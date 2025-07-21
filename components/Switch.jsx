"use client";
import { CustomButton } from "./CustomButton";

export const Switch = ({ isARS, setIsARS }) => {
  return (
    <div className="flex flex-col md:flex-row gap-2 w-full">
      <CustomButton onClick={() => setIsARS(true)}>
        Cambiar a Pesos argentinos
      </CustomButton>
      <CustomButton onClick={() => setIsARS(false)}>
        Cambiar a Dólares físicos
      </CustomButton>
    </div>
  );
};
