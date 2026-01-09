import { useState, useContext, useEffect } from "react"; 
import { ContextoGlobal } from "../context/ContextoEmpleados";
import { calcularDiasVacaciones } from "../utils/CalculadoraVacaciones";

const FormularioEmpleado = () => {
    const { agregarEmpleado, empleadoAEditar, actualizarEmpleado, setEmpleadoAEditar } = useContext(ContextoGlobal);

    const [datos, setDatos] = useState({
        nombre: '',
        puesto: '',
        departamento: '',
        sueldo: '',
        email: '',
        fechaIngreso: '',
        tipoContrato: '', 
        jornada: '',      
        ultimoAumento: '',
        diasVacaciones: '',
    });

    useEffect(() => {
        if (empleadoAEditar) {
            // Si hay un empleado para editar, llenamos el formulario con sus datos
            setDatos(empleadoAEditar);
        } else {
            // Si no limpiamos el formulario
            setDatos({ nombre: '', puesto: '', departamento: '', sueldo: '' , email: '', fechaIngreso:'', tipoContrato: '', jornada: '', ultimoAumento: '', diasVacaciones: ''});
        }
    }, [empleadoAEditar]); 


    const manejarCambios = (e) => {
        const { name, value } = e.target;
        
        // Copiamos los datos actuales
        let nuevosDatos = { ...datos, [name]: value };

        // MAGIA DE AUTOMATIZACIÓN 🪄
        // Si el campo que cambió es "fechaIngreso", calculamos las vacaciones automáticamente
        if (name === "fechaIngreso") {
            const diasAutomaticos = calcularDiasVacaciones(value);
            nuevosDatos.diasVacaciones = diasAutomaticos;
        }

        setDatos(nuevosDatos);
    };

    const manejarEnvio = (e) => {
        e.preventDefault();

        if (!datos.nombre.trim() || !datos.puesto.trim()) return;

    
        if (empleadoAEditar) {
            actualizarEmpleado(datos);
        } else { 
            agregarEmpleado(datos);
            setDatos({ nombre: '', puesto: '', departamento: '', sueldo: '', email: '', fechaIngreso:'' });
        }
    };
    
    // Función para cancelar la edición
    const cancelarEdicion = () => {
        setEmpleadoAEditar(null);
        setDatos({ nombre: '', puesto: '', departamento: '', sueldo: '', email: '', fechaIngreso:''});
    }

    return (
        <div className="contenedor-formulario">
            <h3>{empleadoAEditar ? 'Editar Empleado' : 'Registrar Nuevo Empleado'}</h3>
            
            <form onSubmit={manejarEnvio}>
                
                
                <div className="campo">
                    <label>Nombre Completo:</label>
                    <input type="text" name="nombre" value={datos.nombre} onChange={manejarCambios} required />
                </div>

                <div className="campo">
                    <label>Puesto:</label>
                    <input type="text" name="puesto" value={datos.puesto} onChange={manejarCambios} required />
                </div>

                <div className="campo">
                    <label>Email Corporativo:</label>
                    <input 
                    type="email" 
                    name="email" 
                    placeholder="nombre@gmail.com" 
                    value={datos.email} 
                    onChange={manejarCambios} 
                    required/>
                </div>

                {/* --- 2. DATOS LABORALES (NUEVO BLOQUE) --- */}
                
                <div className="campo">
                    <label>Tipo de Contrato:</label>
                    <select name="tipoContrato" value={datos.tipoContrato} onChange={manejarCambios}>
                        <option value="">Seleccionar...</option>
                        <option value="Full-Time Indeterminado">Full-Time Indeterminado</option>
                        <option value="Plazo Fijo / Temporal">Plazo Fijo / Temporal</option>
                        <option value="Part-Time">Part-Time</option>
                        <option value="Freelance / Monotributo">Freelance / Monotributo</option>
                        <option value="Pasantía">Pasantía</option>
                    </select> 
                </div>

                <div className="campo">
                    <label>Jornada Laboral:</label>
                    <input 
                        type="text" 
                        name="jornada" 
                        placeholder="Ej: Lun a Vie 9-18hs" 
                        value={datos.jornada} 
                        onChange={manejarCambios} 
                    />
                </div>

                <div className="campo">
                    <label>Último Aumento:</label>
                    <input 
                        type="date" 
                        name="ultimoAumento" 
                        value={datos.ultimoAumento} 
                        onChange={manejarCambios} 
                    />
                </div>
                {/* ----------------------------------------- */}

                <div className="campo">
                    <label>Fecha de ingreso</label>
                    <input 
                    type="date" 
                    name="fechaIngreso" 
                    value={datos.fechaIngreso}
                    onChange={manejarCambios}
                    required />
                </div>


                <div className="campo">
                    <label>Departamento:</label>
                    <select name="departamento" value={datos.departamento} onChange={manejarCambios}>
                        <option value="">Seleccionar...</option>
                        <option value="Tecnologia">Tecnología</option>
                        <option value="Diseño">Diseño</option>
                        <option value="Ventas">Ventas</option>
                        <option value="Marketing">Marketing</option>
                    </select> 
                </div>

                <div className="campo">
                    <label>Sueldo:</label>
                    <input type="number" name="sueldo" value={datos.sueldo} onChange={manejarCambios} required />
                </div>

                <div className="campo">
    <label>Días de Vacaciones Disponibles:</label>
    <input 
        type="number" 
        name="diasVacaciones" 
        placeholder="Ej: 14"
        value={datos.diasVacaciones} 
        onChange={manejarCambios} 
    />
</div>

                <div className="botones-form">
                    <button type="submit" className="btn-guardarempleado">
                        {empleadoAEditar ? 'Guardar Cambios' : 'Agregar Empleado'}
                    </button>

                    
                    {empleadoAEditar && (
                        <button 
                            type="button" 
                            onClick={cancelarEdicion}
                            style={{marginLeft: '10px', backgroundColor: '#666'}}
                        >
                            Cancelar
                        </button>
                    )}
                </div>

            </form>
        </div>
    )
}

export default FormularioEmpleado;