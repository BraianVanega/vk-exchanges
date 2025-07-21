"use client";
import { CustomButton } from "./CustomButton";
import { useState } from "react";

export const FormUSD = () => {
  const [data, setData] = useState({
    name: "",
    lastName: "",
    phone: "",
    email: "",
    amount: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !data.name ||
      !data.lastName ||
      !data.phone ||
      !data.email ||
      !data.amount
    ) {
      alert("Por favor completa todos los campos");
      return;
    }

    const messageTopWapp = `Hola VK-EXCHANGES, mi nombre es ${data.name} ${data.lastName}, quiero cambiar ${data.amount} USD. Mi teléfono es ${data.phone} y mi email es ${data.email}.`;

    window.open(
      `https://wa.me/5492233021485?text=${encodeURIComponent(messageTopWapp)}`,
      "_blank"
    );
  };

  return (
    <div className="w-full h-full flex flex-col gap-4 items-center md:min-h-[600px]">
      <p>
        Dejanos toda la info aquí abajo para que podamos coordinar el cambio.
      </p>

      <form className="flex flex-col gap-4 w-full" onSubmit={handleSubmit}>
        <input
          className="w-full border-2 border-gray-300 rounded-md p-2"
          type="text"
          id="name"
          placeholder="Nombre"
          value={data.name}
          onChange={(e) => setData({ ...data, name: e.target.value })}
        />
        <input
          className="w-full border-2 border-gray-300 rounded-md p-2"
          type="text"
          id="lastName"
          placeholder="Apellido"
          value={data.lastName}
          onChange={(e) => setData({ ...data, lastName: e.target.value })}
        />
        <input
          className="w-full border-2 border-gray-300 rounded-md p-2"
          type="tel"
          id="phone"
          placeholder="Teléfono"
          value={data.phone}
          onChange={(e) => setData({ ...data, phone: e.target.value })}
        />
        <input
          className="w-full border-2 border-gray-300 rounded-md p-2"
          type="email"
          id="email"
          placeholder="Email"
          value={data.email}
          onChange={(e) => setData({ ...data, email: e.target.value })}
        />
        <input
          className="w-full border-2 border-gray-300 rounded-md p-2"
          type="number"
          id="amount"
          placeholder="Monto a cambiar en USD"
          value={data.amount}
          onChange={(e) => setData({ ...data, amount: e.target.value })}
        />
        <CustomButton type="submit" onClick={handleSubmit}>
          Enviar datos
        </CustomButton>
      </form>
    </div>
  );
};
