import FormularioEmpleado from '../components/FormularioEmpleado';
import TablaEmpleados from '../components/TablaEmpleados';
import Buscador from '../components/Buscador';

const GestionEmpleados = () => {
  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Gestión de Personal</h2>
      
      {/* 1. Formulario */}
      <FormularioEmpleado />

      <hr />
      
      {/* 2. Buscador */}
      <Buscador />

      {/* 3. Tabla */}
      <TablaEmpleados />
    </div>
  );
};

export default GestionEmpleados;