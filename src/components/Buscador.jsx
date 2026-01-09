import { useContext } from "react";
import { ContextoGlobal } from "../context/ContextoEmpleados";

const Buscador = () => {
    const {busqueda, setBusqueda} = useContext (ContextoGlobal);

    return(
        <div className="contenedor-buscador">
            <input 
            type="text" 
            placeholder="Buscar por nombre, puesto o departamento..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="input-buscador"
            />
        </div>
    );
};

export default Buscador;