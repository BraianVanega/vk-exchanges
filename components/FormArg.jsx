export const FormArg = () => {
  return (
    <div>
      <p>Precio dolar Ambito Compra: $40</p>
      <form>
        <input type="text" placeholder="Nombre" />
        <input type="number" placeholder="CBU" />
        <input type="number" placeholder="Monto a cambiar" />
        {/* por ej : 1000  */}
        <input type="number" placeholder="Monto final a cambiar - comision" />
        {/* por ej : 970 */}
        <p>Recibe: Precio dolar ambito x monto final a cambiar</p>
        <button type="submit">Copiar info de Wise</button>
        <p>Si o si envia el comprobante de Wise tocando en el sgte enlace</p>
        <a href="https://wa.me/5492233021485">Enviar comprobante</a>

        {/* Cuando toque enviar el comprobante, que tambien mande la info al wapp */}
        {/* Esto va a generar que cuando toque enviar, el usuario copie info de Wise para transferir, despues de eso, el boton se convierte en boton de wapp para mandar el comprobante */}
      </form>
    </div>
  );
};

// Si yo quiero cambiar 1000 dolares, estaria cambiando (1000 - 3%) = 970 usd al precio de ambito de compra -> total $1.270.700
