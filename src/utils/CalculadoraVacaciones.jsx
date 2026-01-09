export const calcularDiasVacaciones = (fechaIngreso) => {
    if (!fechaIngreso) return ""; 

    const fechaInicio = new Date(fechaIngreso);
    const fechaHoy = new Date();
    const diferenciaMs = fechaHoy - fechaInicio;
    const aniosAntiguedad = diferenciaMs / (1000 * 60 * 60 * 24 * 365.25);

    // Escala legal argentina (LCT)
    if (aniosAntiguedad < 5) {
        return 14; 
    } else if (aniosAntiguedad >= 5 && aniosAntiguedad < 10) {
        return 21;
    } else if (aniosAntiguedad >= 10 && aniosAntiguedad < 20) {
        return 28;
    } else {
        return 35;
    }
};