export const calcularAntiguedad = (fechaIngreso) =>{
    if(!fechaIngreso) return "N/A";

    const hoy = new Date();
    const ingreso = new Date(fechaIngreso);

    let years = hoy.getFullYear() - ingreso.getFullYear();
    let meses = hoy.getMonth() - ingreso.getMonth();

    if(meses < 0 || (meses === 0 && hoy.getDate() < ingreso.getDate())) {
        years--;
        meses+=12;
    }

    if(years > 0) return `${years} año${years > 1 ? 's' : ''}`;
    if (meses > 0) return `${meses} mes${meses > 1 ? 'es' : ''}`;

    return "Nuevo";
};