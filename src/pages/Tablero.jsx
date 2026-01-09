import { useContext } from 'react';
import { ContextoGlobal } from '../context/ContextoEmpleados';
import { formatearDinero } from '../utils/FormatearDinero';
// 1. IMPORTAMOS LAS HERRAMIENTAS DE GRÁFICOS
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Tablero = () => {
  const { empleados } = useContext(ContextoGlobal);

  // Cálculos
  const totalEmpleados = empleados.length;
  const totalActivos = empleados.filter(emp => emp.esActivo).length;
  const totalInactivos = totalEmpleados - totalActivos;
  
  const nominaMensual = empleados.reduce((total, emp) => {
    return emp.esActivo ? total + Number(emp.sueldo) : total;
  }, 0);

  // 2. PREPARAMOS LOS DATOS PARA EL GRÁFICO
  const datosGrafico = [
    { name: 'Activos', value: totalActivos },
    { name: 'Inactivos', value: totalInactivos },
  ];

  // Colores: Verde para Activos, Rojo para Inactivos
  const COLORES = ['#16a34a', '#dc2626'];

  return (
    <div className="tablero-container">
      <h1>Panel de Control</h1>
      <p>Resumen general de la empresa</p>
      
      {/* TARJETAS (KPIs) */}
      <div className="kpi-grid">
        <div className="card-kpi card-blue">
            <h3 style={{color: 'black'}}>Total Plantilla</h3>
            <p className="kpi-numero">{totalEmpleados}</p>
        </div>
        
        <div className="card-kpi card-gold">
            <h3 style={{color: 'black'}}>Nómina Mensual</h3>
            <p className="kpi-numero">{formatearDinero(nominaMensual)}</p>
        </div>
      </div>

      {/* 3. SECCIÓN DE GRÁFICOS */}
      <div className="graficos-container">
        <h3 style={{color: 'black', marginTop: '40px', textAlign: 'center'}}>Distribución del Personal</h3>
        
        {/* El contenedor debe tener altura definida para que el gráfico se vea */}
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={datosGrafico}
                cx="50%"
                cy="50%"
                innerRadius={60} // Esto lo hace tipo "Dona" (agujero en el medio)
                outerRadius={100}
                fill="#8884d8"
                paddingAngle={5}
                dataKey="value"
                label // Muestra números al lado
              >
                {datosGrafico.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORES[index % COLORES.length]} />
                ))}
              </Pie>
              <Tooltip /> {/* Muestra info al pasar el mouse */}
              <Legend />  {/* Muestra qué color es qué */}
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};

export default Tablero;