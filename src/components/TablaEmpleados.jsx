import { useContext } from "react";
import { Link } from "react-router-dom";
import { ContextoGlobal } from "../context/ContextoEmpleados"; 
import { formatearDinero } from "../utils/FormatearDinero";
import { calcularAntiguedad } from "../utils/CalculadoraFechas";
import * as XLSX from 'xlsx'; //para excel


const TablaEmpleados = () => {
    const { empleados, eliminarEmpleado, alternarEstado, setEmpleadoAEditar, busqueda } = useContext(ContextoGlobal);

    const empleadosFiltrados = empleados.filter((empleado) => {
       
        const textoBusqueda = busqueda.toLowerCase();
        
        return (
            empleado.nombre.toLowerCase().includes(textoBusqueda) || 
            empleado.puesto.toLowerCase().includes(textoBusqueda) ||
            empleado.departamento.toLowerCase().includes(textoBusqueda) ||
            empleado.email?.toLowerCase().includes(textoBusqueda) 
        );
    });


    // 2️⃣ FUNCIÓN PARA DESCARGAR EXCEL
    const descargarExcel = () => {
        // A. Preparar los datos: Creamos una lista nueva "limpia" para el Excel
        const datosParaExcel = empleadosFiltrados.map(emp => ({
            Nombre: emp.nombre,
            Email: emp.email,
            Puesto: emp.puesto,
            Departamento: emp.departamento,
            "Fecha Ingreso": emp.fechaIngreso,
            "Sueldo Bruto": emp.sueldo, // Se exportará como número
            Estado: emp.esActivo ? "Activo" : "Inactivo", // Texto legible
            "Tipo Contrato": emp.tipoContrato || "No especificado",
            "Vacaciones Disponibles": emp.diasVacaciones || 0
        }));

        // B. Crear la hoja de trabajo (Worksheet)
        const hoja = XLSX.utils.json_to_sheet(datosParaExcel);

        // C. Crear el libro (Workbook)
        const libro = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(libro, hoja, "Plantilla");

        // D. Descargar el archivo
        XLSX.writeFile(libro, "Reporte_Empleados.xlsx");
    };

    // 3. Validamos si la lista FILTRADA está vacía
    if (empleados.length === 0) {
        return <div className="mensaje-vacio"><h3>No hay empleados registrados</h3></div>;
    } else if (empleadosFiltrados.length === 0) {
        // Mensaje cuando buscas algo que no existe
        return <div className="mensaje-vacio"><p>No se encontraron resultados para "{busqueda}"</p></div>;
    }

    if (empleados.length === 0) {
        return (
            <div className="mensaje-vacio">
                <h3>No hay empleados registrados</h3>
                <p>Agrega un empleado para comenzar!</p>
            </div>
        );
    }

    return (
        <div className="contendor-tabla">
            {/* 3️⃣ CABECERA CON BOTÓN EXCEL */}
            <div className="tabla-header"></div>
            <h2>Lista de Plantilla</h2>
            {/* Solo mostramos el botón si hay datos para exportar */}
                {empleadosFiltrados.length > 0 && (
                    <button onClick={descargarExcel} className="btn-excel">
                        📊 Exportar a Excel
                    </button>
                )}
            <table className="tabla-empleados">
                <thead>
                    <tr>
                        <th>Nombre/Email</th>
                        <th>Puesto</th>
                        <th>Departamento</th>
                        <th>Antiguedad</th>
                        <th>Sueldo</th>
                        <th>Estado</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {empleadosFiltrados.map((empleado) => (
                        <tr key={empleado.id} className={!empleado.esActivo ? 'fila-inactiva' : ''}>
                           <td>
                                <Link 
                                    to={`/empleado/${empleado.id}`} 
                                    style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
                                >
                                    <div style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                        {/* Nombre en negrita */}
                                        <strong className="nombre-link">{empleado.nombre}</strong>
                                        {/* Flechita azul */}
                                        <span style={{ fontSize: '0.8rem', color: '#2563eb' }}>↗</span>
                                    </div>
                                </Link>
                                <div style={{ fontSize: '0.85rem', color: '#888' }}>{empleado.email || "Sin email"}</div>
                            </td>
                            <td>{empleado.puesto}</td>
                            <td>{empleado.departamento}</td>
                            <td>
                                {calcularAntiguedad(empleado.fechaIngreso)}
                            </td>
                            <td>{formatearDinero(empleado.sueldo)}
                            </td>

                            <td>
                                <span className={empleado.esActivo ? 'badge-activo' : 'badge-inactivo'}>
                                    {empleado.esActivo ? '🟢 Activo' : '🔴 Inactivo'}
                                </span>
                            </td>

                            <td className="acciones">
                                <button
                                    className="btn-editar"
                                    onClick={() => setEmpleadoAEditar(empleado)}
                                >
                                    ✏️
                                </button>

                                
                                <button
                                    className={empleado.esActivo ? 'btn-desactivar' : 'btn-activar'}
                                    onClick={() => alternarEstado(empleado.id)}
                                    title={empleado.esActivo ? "Dar de baja" : "Reactivar"}
                                >
                                    {empleado.esActivo ? '🚫' : '✅'}
                                </button>

                                <button
                                    className="btn-eliminar"
                                    onClick={() => eliminarEmpleado(empleado.id)}
                                    title="Eliminar permanentemente"
                                >
                                    🗑️
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default TablaEmpleados;