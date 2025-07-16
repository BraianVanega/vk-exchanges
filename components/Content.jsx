export const Content = ({ isARS }) => {
  return (
    <div className="flex flex-col gap-2">
      <h1>Contenido</h1>
      <div className="flex gap-2">
        {isARS ? (
          <>
            <p>Pesos argentinos</p>
            <p>$40</p>
          </>
        ) : (
          <>
            <p>Dólares físicos</p>
            <p>$40</p>
          </>
        )}
      </div>
    </div>
  );
};
