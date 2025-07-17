import { CustomButton } from "./CustomButton";

export const FormUSD = () => {
  return (
    <div className="w-full h-full flex flex-col gap-4 items-center min-h-[600px]">
      <p>
        Acá no mostramos precio dolar, solo ingresa cuanto quiere cambiar y te
        lleva a wapp
      </p>

      <form className="flex flex-col gap-4 w-full">
        <input
          className="w-fullborder-2 border-gray-300 rounded-md p-2"
          type="text"
          placeholder="Nombre"
        />
        <input
          className="w-full border-2 border-gray-300 rounded-md p-2"
          type="text"
          placeholder="Apellido"
        />
        <input
          className="w-full border-2 border-gray-300 rounded-md p-2"
          type="tel"
          placeholder="Teléfono"
        />
        <input
          className="w-full border-2 border-gray-300 rounded-md p-2"
          type="email"
          placeholder="Email"
        />
        <input
          className="w-full border-2 border-gray-300 rounded-md p-2"
          type="number"
          placeholder="Monto"
        />
        <CustomButton
          className="w-full bg-green-500 text-white rounded-md p-2"
          type="submit"
        >
          Enviar
        </CustomButton>
        {/* Esto tiene que mandar esta info al nunero de whatsapp +2233021485 */}
      </form>
    </div>
  );
};
