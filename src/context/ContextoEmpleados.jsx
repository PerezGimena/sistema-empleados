import { createContext, useState, useEffect } from "react";

export const ContextoGlobal = createContext();

export const ProveedorEmpleados = ({ children }) => {

    const [empleados, setEmpleados] = useState(() => {
        const empleadosGuardados = localStorage.getItem("empleados_v2");
        
        // Si hay datos guardados, los convertimos de Texto a Array (JSON.parse)
        if (empleadosGuardados) {
            return JSON.parse(empleadosGuardados);
        }
        
        // Si no hay nada (primera vez), devolvemos los datos de prueba
        return [
          { 
        id: 1, 
        nombre: "Gimena Perez", 
        puesto: "Dev Software", 
        departamento: "Tecnologia", 
        sueldo: 3000, 
        esActivo: true,
        email: "gime@empresa.com",   
        fechaIngreso: "2022-01-15",
        tipoContrato: "Full-Time Indeterminado",
        ultimoAumento: "2023-12-01",
        jornada: "Lunes a Viernes (9:00 - 18:00)",
        diasVacaciones: 14
    },
    { 
        id: 2, 
        nombre: "Miguel Perez", 
        puesto: "Diseñador UX", 
        departamento: "Diseño", 
        sueldo: 2800, 
        esActivo: true,
        email: "miguel@empresa.com",    
        fechaIngreso: "2023-06-20",
        tipoContrato: "Freelance / Monotributo",
        ultimoAumento: "2023-11-15",
        jornada: "Flexible (Por objetivos)",
        diasVacaciones: 14
    },
    { 
        id: 3, 
        nombre: "Jorge Lopez", 
        puesto: "Gerente Ventas", 
        departamento: "Ventas", 
        sueldo: 4500, 
        esActivo: false,
        email: "jorge@empresa.com", 
        fechaIngreso: "2021-11-01",
        tipoContrato: "Contrato por servicios",
        ultimoAumento: "2023-11-15",
        jornada: "Flexible – cumplimiento de objetivos",
        diasVacaciones: 14
    }
        ];
    });

   
    const [empleadoAEditar, setEmpleadoAEditar] = useState(null);
    const [busqueda, setBusqueda] = useState("");

    useEffect(()=>{
        localStorage.setItem("empleados_v2", JSON.stringify(empleados));
    }, [empleados]);

    const agregarEmpleado = (empleadoNuevo) => {
        const empleadoConId = { ...empleadoNuevo, id: Date.now(), esActivo: true };
        setEmpleados([...empleados, empleadoConId]);
    }

    const eliminarEmpleado = (id) => {
        const listaNueva = empleados.filter((empleado) => empleado.id !== id);
        setEmpleados(listaNueva);
    }

    
    const alternarEstado = (id) => {
        const listaActualizada = empleados.map(empleado => {
            if (empleado.id === id) {
                return { ...empleado, esActivo: !empleado.esActivo };
            }
            return empleado;
        });
        setEmpleados(listaActualizada);
    };

    const actualizarEmpleado = (empleadoActualizado) => {
        const listaActualizada=empleados.map((empleado) =>
        empleado.id === empleadoActualizado.id? empleadoActualizado: empleado
    );
    setEmpleados(listaActualizada);
    setEmpleadoAEditar(null);
    }



    return (
        <ContextoGlobal.Provider value={{
            empleados,
            agregarEmpleado,
            eliminarEmpleado,
            alternarEstado,      
            empleadoAEditar,     // <--- Necesario para que no falle la tabla
            setEmpleadoAEditar,   
            actualizarEmpleado,
            busqueda,
            setBusqueda
        }}>
            {children}
        </ContextoGlobal.Provider>
    );
};