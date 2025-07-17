"use client";
import { CustomButton } from "./CustomButton";
import { useState, useEffect } from "react";

export const FormARS = ({ usdPriceExternal = 1100 }) => {
  const usdPrice = 1130;
  const [amountToChange, setAmountToChange] = useState("");
  const [finalAmountToChange, setFinalAmountToChange] = useState(0);
  const comision = process.env.NEXT_PUBLIC_COMISSION / 100;
  const totalReceived = finalAmountToChange * usdPrice;

  useEffect(() => {
    const amount = parseFloat(amountToChange) || 0;
    setFinalAmountToChange(amount - amount * comision);
  }, [amountToChange, comision]);

  return (
    <div className="w-full h-full min-h-[600px]">
      <div className="flex flex-col gap-4 w-full items-center">
        <div className="flex flex-col gap-4 w-full items-center">
          <p className="text-2xl font-bold">
            Precio dolar Ambito Compra: ${usdPriceExternal}
          </p>
          <form className="flex flex-col gap-4 w-full">
            <input
              className="w-full border-2 border-gray-300 rounded-md p-2"
              type="text"
              placeholder="Nombre"
            />
            <input
              className="w-full border-2 border-gray-300 rounded-md p-2"
              type="number"
              maxLength={22}
              minLength={22}
              pattern="\d{22}"
              placeholder="CBU"
            />
            <input
              className="w-full border-2 border-gray-300 rounded-md p-2"
              type="number"
              placeholder="Monto a cambiar en USD"
              value={amountToChange}
              onChange={(e) => setAmountToChange(e.target.value)}
            />

            {amountToChange && (
              <div className="flex flex-col gap-4 w-full items-center">
                <p className="text-2xl font-bold">
                  Monto final a cambiar: {finalAmountToChange} USD
                </p>
                <p className="text-2xl font-bold">
                  Recibe: ${totalReceived} ARS
                </p>
                <CustomButton>Copiar info de Wise</CustomButton>
                <p>
                  Si o si envia el comprobante de Wise tocando en el sgte enlace
                </p>
                <a href="https://wa.me/5492233021485">Enviar comprobante</a>
              </div>
            )}

            {/* Cuando toque enviar el comprobante, que tambien mande la info al wapp */}
            {/* Esto va a generar que cuando toque enviar, el usuario copie info de Wise para transferir, despues de eso, el boton se convierte en boton de wapp para mandar el comprobante */}
          </form>
        </div>
      </div>
    </div>
  );
};

// Si yo quiero cambiar 1000 dolares, estaria cambiando (1000 - 3%) = 970 usd al precio de ambito de compra -> total $1.270.700
