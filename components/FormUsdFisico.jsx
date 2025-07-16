export const FormUsdFisico = () => {
  return (
    <div>
      <p>
        Acá no mostramos precio dolar, solo ingresa cuanto quiere cambiar y te
        lleva a wapp
      </p>

      <form>
        <input type="text" placeholder="Nombre" />
        <input type="text" placeholder="Apellido" />
        <input type="tel" placeholder="Teléfono" />
        <input type="email" placeholder="Email" />
        <input type="number" placeholder="Monto" />
        <button type="submit">Enviar</button>
        {/* Esto tiene que mandar esta info al nunero de whatsapp +2233021485 */}
      </form>
    </div>
  );
};
