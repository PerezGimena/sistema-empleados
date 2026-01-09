import { Link } from 'react-router-dom'; 
import { useContext } from 'react';
import { ContextoGlobal } from '../context/ContextoEmpleados';

const BarraNavegacion = () => {
  const { nombreEmpresa } = useContext(ContextoGlobal);

  return (
    <nav className="sidebar">
      <h2>{nombreEmpresa}</h2> 
      
      <ul>
        <li>
            <Link to="/">📊 Tablero Principal</Link>
        </li>
        <li>
            <Link to="/empleados">👥 Gestión Empleados</Link>
        </li>
      </ul>
    </nav>
  );
};

export default BarraNavegacion;