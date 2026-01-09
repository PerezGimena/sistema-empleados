export const formatearDinero = (cantidad) => {
    if (!cantidad) return "$ 0";
    return new Intl.NumberFormat('es-AR', { //API que sirve para formatear números según el país.
        style: 'currency', //agrega el símbolo $.
        currency: 'ARS', //Moneda
        minimumFractionDigits: 0 //Cero decimales.
    }).format(cantidad);
}