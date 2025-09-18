import { Route, Routes } from "react-router-dom"
import Contacto from "./Componentes/Contacto";
import Damas from "./Pages/Damas";
import Caballeros from "./Pages/Caballeros";
import Hombres from "./Componentes/Hombres";
import Portada from "./Componentes/Portada";
import Dama from "./Componentes/Dama";
import Menu from "./Componentes/Menu"
import Descuentos from "./Componentes/Descuentos";


const App = () => {

  return (
    <>
    {/* Menú fijo */}
    <Menu
      inicio="Inicio"
      bluzas="Bluzas"
      buzos="Buzos"
      vestidos="Vestidos"
      jeans="Jeans"
      camisetas="Camisetas"
      about="About"
      dama="Dama"
      caballero="Caballero"
      contacto="Contacto"
    />

    <Routes>
      {/* Página principal */}
      <Route 
        path="/" 
        element={
          <>
            <Portada />
            <Dama />
            <Hombres />
            <Descuentos />
          </>
        } 
      />

      {/* Páginas independientes */}
      <Route path="/damas" element={<Damas />} />
      <Route path="/caballeros" element={<Caballeros />} />
      <Route path="/contacto" element={<Contacto />} />
    </Routes>

   
  </>
  )
}

export default App

