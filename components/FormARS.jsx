"use client";
import { a } from "framer-motion/client";
import { CustomButton } from "./CustomButton";
import { useState, useEffect } from "react";

export const FormARS = ({ usdPriceExternal = 1100, wiseInfo }) => {
  const [name, setName] = useState("");
  const [cbu, setCbu] = useState("");
  const [amountToChange, setAmountToChange] = useState("");
  const [finalAmountToChange, setFinalAmountToChange] = useState(0);
  const [isCopied, setIsCopied] = useState(false);
  const comision = process.env.NEXT_PUBLIC_COMISSION / 100;
  const totalReceived = finalAmountToChange * usdPriceExternal;
  const wiseTag = wiseInfo.tipo_de_cuenta === "Wisetag o Email";
  const infoToWapp = {
    name: name,
    cbu: cbu,
    amountToChange: amountToChange,
    finalAmountToChange: finalAmountToChange,
  };
  useEffect(() => {
    const amount = parseFloat(amountToChange) || 0;
    setFinalAmountToChange(amount - amount * comision);
  }, [amountToChange, comision]);

  const handleCopyWiseInfo = async () => {
    try {
      await navigator.clipboard.writeText(wiseInfo.email_or_link);
      setIsCopied(true);

      setTimeout(() => {
        setIsCopied(false);
      }, 3000);
    } catch (error) {
      console.error("Error al copiar:", error);
    }
  };

  const messageTopWapp = `Hola VK-EXCHANGES, mi nombre es ${name}, quiero cambiar ${amountToChange} USD por ${totalReceived} ARS. Mi CBU es ${cbu}. Abajo te adjunto el comprobante de Wise.`;

  return (
    <div className="w-full h-full md:min-h-[600px]">
      <div className="flex flex-col gap-4 w-full items-center">
        <div className="flex flex-col gap-4 w-full items-center">
          <p className="text-2xl font-bold">
            Precio dolar: ${usdPriceExternal}
          </p>
          <form className="flex flex-col gap-4 w-full">
            <input
              className="w-full border-2 border-gray-300 rounded-md p-2"
              type="text"
              id="name-ars"
              placeholder="Nombre"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              className="w-full border-2 border-gray-300 rounded-md p-2"
              type="number"
              maxLength={22}
              minLength={22}
              pattern="\d{22}"
              id="cbu-ars"
              placeholder="CBU"
              value={cbu}
              onChange={(e) => setCbu(e.target.value)}
            />
            <input
              className="w-full border-2 border-gray-300 rounded-md p-2"
              type="number"
              id="amount-ars"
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
                  Recibís: ${totalReceived} ARS
                </p>
                {wiseTag ? (
                  <CustomButton
                    onClick={handleCopyWiseInfo}
                    className={isCopied ? "bg-green-500" : ""}
                  >
                    {isCopied ? "¡Copiado!" : "Copiar info de Wise"}
                  </CustomButton>
                ) : (
                  <a href={wiseInfo.email_or_link} target="_blank">
                    <CustomButton>Pagar por Wise</CustomButton>
                  </a>
                )}
                <p>Enviar comprobante en el siguiente enlace:</p>
                <a
                  href={`https://wa.me/5492233021485?text=${encodeURIComponent(
                    messageTopWapp
                  )}`}
                  target="_blank"
                >
                  <CustomButton>Enviar comprobante</CustomButton>
                </a>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

// Si yo quiero cambiar 1000 dolares, estaria cambiando (1000 - 3%) = 970 usd al precio de ambito de compra -> total $1.270.700
