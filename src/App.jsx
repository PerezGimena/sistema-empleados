import { Routes, Route, Link } from 'react-router-dom'; 
import Tablero from './pages/Tablero';
import GestionEmpleados from './pages/GestionEmpleados';
import './App.css';
import BarraNavegacion from './components/BarraNavegacion';
import PerfilEmpleado from './pages/PerfilEmpleado';

function App() {
  return (
    <div className="app-layout">
      
      <BarraNavegacion/>

      <main className="contenido-principal">
        <Routes>
          <Route path="/" element={<Tablero />} />
          <Route path="/empleados" element={<GestionEmpleados />} />
          <Route path="/empleado/:id" element={<PerfilEmpleado />} />
          <Route path="*" element={<h2>Página no encontrada 404</h2>} />
        </Routes>
      </main>

    </div>
  )
}

export default App;