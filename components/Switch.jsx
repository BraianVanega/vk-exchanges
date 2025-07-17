"use client";
import { CustomButton } from "./CustomButton";

export const Switch = ({ isARS, setIsARS }) => {
  return (
    <div className="flex flex-row gap-2">
      <CustomButton onClick={() => setIsARS(true)}>
        Cambiar a Pesos argentinos
      </CustomButton>
      <CustomButton onClick={() => setIsARS(false)}>
        Cambiar a Dólares físicos
      </CustomButton>
    </div>
  );
};
