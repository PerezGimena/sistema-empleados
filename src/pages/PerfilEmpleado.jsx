import { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { ContextoGlobal } from "../context/ContextoEmpleados";
import { formatearDinero } from "../utils/FormatearDinero";
import { calcularAntiguedad } from "../utils/CalculadoraFechas";

const PerfilEmpleado = () => {
    const { id } = useParams();
    const { empleados, actualizarEmpleado } = useContext(ContextoGlobal);
    
    // Buscamos al empleado por ID
    const empleado = empleados.find(emp => emp.id.toString() === id);

    if (!empleado) return <div className="error-msg">Empleado no encontrado</div>;

  const gestionarVacaciones = () => {
        const diasDisponibles = empleado.diasVacaciones || 0;
        
        const solicitud = prompt(
            `El empleado tiene ${diasDisponibles} días disponibles.\n\n` + 
            `¿Cuántos días de vacaciones quieres REGISTRAR?`
        );
        
        if (!solicitud) return; 
        const diasPedir = parseInt(solicitud);

        if (isNaN(diasPedir) || diasPedir <= 0) {
            alert("Por favor ingresa un número válido.");
            return;
        }

        if (diasPedir > diasDisponibles) {
            alert("❌ Error: No tiene suficientes días disponibles.");
            return;
        }

        // --- AQUI ESTA LA MAGIA DEL HISTORIAL ---
        
        // 1. Creamos el registro del movimiento
        const nuevoMovimiento = {
            fecha: new Date().toLocaleDateString(), // Guarda la fecha de hoy
            cantidad: diasPedir
        };

        // 2. Recuperamos el historial anterior (o creamos uno vacío si es el primero)
        const historialAnterior = empleado.historialVacaciones || [];

        // 3. Actualizamos al empleado con el nuevo saldo Y el nuevo historial
        const empleadoActualizado = {
            ...empleado, 
            diasVacaciones: diasDisponibles - diasPedir, // Resta el saldo
            historialVacaciones: [...historialAnterior, nuevoMovimiento] // Agrega al historial
        };

        actualizarEmpleado(empleadoActualizado);
        alert(`✅ ¡Registrado! Se descontaron ${diasPedir} días.`);
    };


    return (
        <div className="perfil-container">
            <Link to="/empleados" className="btn-volver">← Volver al listado</Link>

            {/* SECCIÓN 1️⃣: HEADER CON INFORMACIÓN BÁSICA */}
            <div className="perfil-header">
                {/* Avatar con Iniciales */}
                <div className="avatar-grande">
                    {empleado.nombre.charAt(0)}
                </div>

                <div className="header-info">
                    {/* Nombre y Puesto */}
                    <h1>{empleado.nombre}</h1>
                    <p className="subtitulo">{empleado.puesto} | <span className="text-muted">{empleado.departamento}</span></p>

                    {/* Fila de Badges (Etiquetas) */}
                    <div className="badges-row">
                        {/* Estado Activo/Inactivo */}
                        <span className={empleado.esActivo ? 'badge-activo' : 'badge-inactivo'}>
                            {empleado.esActivo ? '🟢 Activo' : '🔴 Inactivo'}
                        </span>

                        {/* Fecha de Ingreso */}
                        <span className="badge-neutro">
                            📅 Ingreso: {empleado.fechaIngreso}
                        </span>

                        {/* Antigüedad Calculada */}
                        <span className="badge-neutro destacado">
                            ⏳ {calcularAntiguedad(empleado.fechaIngreso)}
                        </span>
                    </div>
                </div>
            </div>

            {/* SECCIÓN 2️⃣: INFORMACIÓN LABORAL */}
            <div className="seccion-laboral">
                <h3>💼 Información Laboral y Contrato</h3>
                
                <div className="laboral-grid">
                    {/* Tarjeta de Contrato */}
                    <div className="dato-laboral">
                        <label>Tipo de Contrato</label>
                        <p>{empleado.tipoContrato || "No especificado"}</p>
                    </div>

                    {/* Tarjeta de Jornada */}
                    <div className="dato-laboral">
                        <label>Jornada Laboral</label>
                        <p>{empleado.jornada || "Estándar"}</p>
                    </div>

                    {/* Tarjeta de Aumento */}
                    <div className="dato-laboral">
                        <label>Último Aumento</label>
                        <p>{empleado.ultimoAumento || "Sin registrar"}</p>
                    </div>

                    {/* Tarjeta de Sueldo (Destacada) */}
                    <div className="dato-laboral sueldo-card">
                        <label>Sueldo Bruto Actual</label>
                        <p className="precio-gigante">{formatearDinero(empleado.sueldo)}</p>
                    </div>
                    <div className="dato-laboral card-vacaciones" style={{ gridColumn: 'span 2' }}>
    <h3>✈️ Vacaciones</h3>
    <div className="numero-gigante">
        {empleado.diasVacaciones || 0}
    </div>
    <p>Días disponibles</p>
    
    {/* Texto cambiado a "Registrar Vacaciones" */}
    <button 
        className="btn-solicitar"
        onClick={gestionarVacaciones}
    >
        📝 Registrar Vacaciones
    </button>

                    </div>
                </div>
            </div>
<div className="seccion-historial">
                <h3>📋 Historial de Licencias Tomadas</h3>
                
                {(!empleado.historialVacaciones || empleado.historialVacaciones.length === 0) ? (
                    <p>Aún no se han registrado vacaciones para este empleado.</p>
                ) : (
                    <table >
                        <thead>
                            <tr>
                                <th >Fecha de Registro</th>
                                <th >Días Tomados</th>
                            </tr>
                        </thead>
                        <tbody>
                            {empleado.historialVacaciones.map((movimiento, index) => (
                                <tr key={index}>
                                    <td>{movimiento.fecha}</td>
                                    <td> - {movimiento.cantidad} días</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default PerfilEmpleado;