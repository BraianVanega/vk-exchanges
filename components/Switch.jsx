export const Switch = ({ isARS, setIsARS }) => {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-2xl font-bold">Cambiar de tipo de cambio</h1>
      <select className="bg-white text-black rounded-md p-2">
        <option value="1" onClick={() => setIsARS(!isARS)}>
          Cambiar a Pesos argentinos
        </option>
        <option value="2" onClick={() => setIsARS(!isARS)}>
          Cambiar a Dólares físicos
        </option>
      </select>
    </div>
  );
};
